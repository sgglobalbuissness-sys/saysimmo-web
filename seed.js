const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

// Read env variables manually
const envFile = fs.readFileSync('.env.local', 'utf-8');
const lines = envFile.split('\n');
let SUPABASE_URL = '';
let SUPABASE_KEY = ''; // We can use the service role key or anon key if RLS allows inserts. But we might need admin auth or turn off RLS. Wait, RLS on properties table?
// The user previously said check-db worked, we will use anon key for now since they are probably testing without RLS or the POST API might be better.
lines.forEach(line => {
  if (line.startsWith('NEXT_PUBLIC_SUPABASE_URL=')) SUPABASE_URL = line.split('=')[1].trim();
  if (line.startsWith('NEXT_PUBLIC_SUPABASE_ANON_KEY=')) SUPABASE_KEY = line.split('=')[1].trim();
});

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
const properties = JSON.parse(fs.readFileSync('src/data/properties.json', 'utf-8'));

async function seed() {
  console.log('Seeding Supabase...');
  for (const p of properties) {
    const { error } = await supabase.from('properties').insert([p]);
    if (error) {
      console.error('Error inserting', p.title, error.message);
    } else {
      console.log('Inserted', p.title);
    }
  }
  console.log('Done.');
}
seed();
