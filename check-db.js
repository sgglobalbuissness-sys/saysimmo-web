const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

// Read env variables manually for this script
const envFile = fs.readFileSync('.env.local', 'utf-8');
const lines = envFile.split('\n');
let SUPABASE_URL = '';
let SUPABASE_ANON_KEY = '';

lines.forEach(line => {
  if (line.startsWith('NEXT_PUBLIC_SUPABASE_URL=')) SUPABASE_URL = line.split('=')[1].trim();
  if (line.startsWith('NEXT_PUBLIC_SUPABASE_ANON_KEY=')) SUPABASE_ANON_KEY = line.split('=')[1].trim();
});

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function checkDatabase() {
  console.log('Vérification de la connexion à Supabase...');
  
  // Try to query the properties table
  const { data, error } = await supabase.from('properties').select('id').limit(1);
  
  if (error) {
    console.error('Erreur :', error.message);
    if (error.code === '42P01') {
      console.log('-> La table "properties" n\'existe pas encore.');
    }
  } else {
    console.log('-> Succès ! La table "properties" existe et est accessible.');
  }
}

checkDatabase();
