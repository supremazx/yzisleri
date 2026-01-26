const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

async function makeAdmin() {
    const email = process.argv[2];

    if (!email) {
        console.error('Please provide an email address.');
        console.error('Usage: node scripts/make-admin.js <email>');
        process.exit(1);
    }

    // Read .env.local manually since dotenv might not be installed
    let envConfig = {};
    try {
        // Try to find .env.local in the current directory or the parent directory of the script
        let envPath = path.resolve(process.cwd(), '.env.local');

        if (!fs.existsSync(envPath)) {
            // Fallback to project root relative to this script (assuming script is in /scripts)
            envPath = path.resolve(__dirname, '..', '.env.local');
        }

        if (fs.existsSync(envPath)) {
            console.log(`Reading env from: ${envPath}`);
            const envFile = fs.readFileSync(envPath, 'utf8');
            envFile.split('\n').forEach(line => {
                const match = line.match(/^([^=]+)=(.*)$/);
                if (match) {
                    const key = match[1].trim();
                    const value = match[2].trim().replace(/^["']|["']$/g, ''); // Remove quotes
                    envConfig[key] = value;
                }
            });
        } else {
            console.warn('Could not find .env.local file.');
        }
    } catch (error) {
        console.warn('Could not read .env.local file. Relying on process.env.');
    }

    const supabaseUrl = envConfig.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    // Try to find the service role key individually or fall back to known names
    const supabaseServiceRoleKey = envConfig.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
    const anonKey = envConfig.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl) {
        console.error('Error: NEXT_PUBLIC_SUPABASE_URL is missing.');
        process.exit(1);
    }

    if (!supabaseServiceRoleKey) {
        console.error('Error: SUPABASE_SERVICE_ROLE_KEY is missing from .env.local');
        console.error('You need the "service_role" secret from your Supabase Project Settings > API.');
        process.exit(1);
    }

    if (supabaseServiceRoleKey === anonKey) {
        console.warn('WARNING: SUPABASE_SERVICE_ROLE_KEY appears to be identical to NEXT_PUBLIC_SUPABASE_ANON_KEY.');
        console.warn('The Anon key does NOT have permission to manage users. Please use the Service Role key.');
    }

    // Debug JWT
    try {
        const payload = JSON.parse(atob(supabaseServiceRoleKey.split('.')[1]));
        console.log('Service Role Key Payload:', payload);
        if (payload.role !== 'service_role') {
            console.error('CRITICAL: The provided key does NOT have "role": "service_role". It is not a valid Service Role Key.');
            console.error('Please verify you copied the "service_role" secret, not the "anon" public key or a random string.');
        }
    } catch (e) {
        console.warn('Could not decode Service Role Key as JWT. Is it a valid JWT?');
    }

    console.log(`Supabase URL: ${supabaseUrl}`);
    console.log(`Service Role Key length: ${supabaseServiceRoleKey.length}`);

    console.log(`Connecting to Supabase at ${supabaseUrl}...`);
    const supabase = createClient(supabaseUrl, supabaseServiceRoleKey, {
        auth: {
            autoRefreshToken: false,
            persistSession: false
        }
    });

    try {
        // List users to find the one with the email
        // Note: listUsers is paginated, but usually for a small app checking specific email we can search easier if the API supports it. 
        // Unfortunately listUsers doesn't support filter by email easily in all versions, but let's try getting the user by ID if we don't have a direct email search or just list and find.
        // Actually, normally utilize `listUsers` and filter.

        console.log(`Searching for user: ${email}...`);

        // In newer supabase-js, generally we iterate or utilize getUser (which requires a JWT).
        // Admin API limit defaults to 50.
        const { data: { users }, error: listError } = await supabase.auth.admin.listUsers({
            perPage: 1000 // Simple approach for now
        });

        if (listError) throw listError;

        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

        if (!user) {
            console.error(`User with email ${email} not found.`);
            process.exit(1);
        }

        console.log(`Found user ${user.id}. Updating role to 'admin'...`);

        const { data, error: updateError } = await supabase.auth.admin.updateUserById(
            user.id,
            { user_metadata: { ...user.user_metadata, role: 'admin' } }
        );

        if (updateError) throw updateError;

        console.log(`Success! User ${email} is now an admin.`);

    } catch (error) {
        console.error('Error updating user:', error.message);
        process.exit(1);
    }
}

makeAdmin();
