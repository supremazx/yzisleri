const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

async function syncEmails() {
    // Read .env.local manually
    let envConfig = {};
    try {
        let envPath = path.resolve(process.cwd(), '.env.local');
        if (!fs.existsSync(envPath)) {
            envPath = path.resolve(__dirname, '..', '.env.local');
        }

        if (fs.existsSync(envPath)) {
            const envFile = fs.readFileSync(envPath, 'utf8');
            envFile.split('\n').forEach(line => {
                const match = line.match(/^([^=]+)=(.*)$/);
                if (match) {
                    const key = match[1].trim();
                    const value = match[2].trim().replace(/^["']|["']$/g, '');
                    envConfig[key] = value;
                }
            });
        }
    } catch (error) {
        console.warn('Could not read .env.local file.');
    }

    const supabaseUrl = envConfig.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceRoleKey = envConfig.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseServiceRoleKey) {
        console.error('Error: Credentials missing.');
        process.exit(1);
    }

    const supabase = createClient(supabaseUrl, supabaseServiceRoleKey, {
        auth: { autoRefreshToken: false, persistSession: false }
    });

    console.log('Fetching all users from Auth...');
    const { data: { users }, error } = await supabase.auth.admin.listUsers({ perPage: 1000 });

    if (error) {
        console.error('Error fetching users:', error);
        process.exit(1);
    }

    console.log(`Found ${users.length} users. Syncing emails to profiles...`);

    for (const user of users) {
        if (!user.email) continue;

        console.log(`Syncing ${user.email}...`);

        // Check if profile exists and update email
        // If it doesn't exist, this might create it depending on RLS but strictly we are just updating
        const { error: updateError } = await supabase
            .from('profiles')
            .update({ email: user.email })
            .eq('id', user.id);

        if (updateError) {
            // If update failed, maybe row doesn't exist? Try insert/upsert
            // But usually profile exists. If missing column, that's another issue.
            // Wait, 'email' column might not EXIST in profiles table yet if schema didn't have it.
            // The schema I saw didn't have 'email' column in profiles table!
            // I need to check if schema has email column. 
            // 001_create_schema.sql did NOT have email column.
            console.error(`Failed to update ${user.email}:`, updateError.message);
        }
    }
}

// Wait! I need to checking if 'email' column exists in profiles first.
// The schema I read in 001_create_schema.sql:
// CREATE TABLE IF NOT EXISTS public.profiles (
//   id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
//   full_name TEXT,
//   avatar_url TEXT,
//   ...
//   company_website TEXT,
//   created_at TIMESTAMPTZ DEFAULT NOW(),
//   updated_at TIMESTAMPTZ DEFAULT NOW()
// );
// There is NO email column! 
// So I must first advise the user to Add the column via SQL Editor.

console.log("Script analysis: 'email' column might be missing from public.profiles table.");
