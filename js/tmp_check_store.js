const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://wynmejzsybkxhqvazjzu.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind5bm1lanpzeWJreGhxdmF6anp1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM1NzU4MzAsImV4cCI6MjA4OTE1MTgzMH0.f9MFrnPZ4ODzJOz71zuWtuCThWO5UUyEv1FkWDEzRiU';
const supabase = createClient(supabaseUrl, supabaseKey);

async function findDemoStore() {
    const { data, error } = await supabase
        .from('users')
        .select('email, store_slug, store_active')
        .not('store_slug', 'is', null)
        .eq('store_active', true)
        .limit(1);

    if (error) {
        console.error('Error fetching users:', error);
        return;
    }

    if (data && data.length > 0) {
        console.log('DEMO_STORE_FOUND:', data[0].store_slug);
    } else {
        console.log('NO_DEMO_STORE_FOUND');
        // Try to find any user to update
        const { data: anyUser } = await supabase.from('users').select('id, email').limit(1);
        if (anyUser && anyUser.length > 0) {
            console.log('SUGGESTED_USER_ID:', anyUser[0].id);
        }
    }
}

findDemoStore();
