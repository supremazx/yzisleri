
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://yztwgpypebzajsicijle.supabase.co";
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl6dHdncHlwZWJ6YWpzaWNpamxlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkzNzE3OTMsImV4cCI6MjA4NDk0Nzc5M30.mqCsIxmqvYBU6OqiqcCYXd-J8MRLQzO1eovHWc_nVeM";

async function checkJobs() {
    console.log("Connecting to Supabase...");
    const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    const { data, error, count } = await supabase
        .from('jobs')
        .select('*', { count: 'exact' })
        .order('created_at', { ascending: false })
        .limit(5);

    if (error) {
        console.error("Error fetching jobs:", error);
        return;
    }

    console.log(`Found ${count} total jobs.`);

    if (data && data.length > 0) {
        const sample = data[0];
        console.log("Sample Job Keys:", Object.keys(sample));
        console.log("Sample Job Data:", JSON.stringify(sample, null, 2));

        data.forEach(job => {
            // @ts-ignore
            console.log(`- [Status: ${job.status}] [IsActive: ${job.is_active}] ${job.title} (Slug: ${job.slug})`);
        });
    } else {
        console.log("No jobs found.");
    }
}

checkJobs();
