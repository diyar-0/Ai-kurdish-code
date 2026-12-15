import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

export let configurationError = '';
export let supabase = null;

if (supabaseUrl && supabaseAnonKey) {
  try {
    const parsedUrl = new URL(supabaseUrl);
    if (
      parsedUrl.protocol !== 'https:' &&
      parsedUrl.hostname !== 'localhost' &&
      parsedUrl.hostname !== '127.0.0.1'
    ) {
      throw new Error('Supabase URL دەبێت HTTPS بێت.');
    }
    if (
      parsedUrl.hostname.endsWith('.supabase.co') &&
      (parsedUrl.pathname !== '/' || parsedUrl.search || parsedUrl.hash)
    ) {
      throw new Error('VITE_SUPABASE_URL دەبێت URL ـی بنەڕەتی پرۆژەکە بێت، بەبێ path یان query.');
    }

    supabase = createClient(supabaseUrl, supabaseAnonKey);
  } catch (error) {
    configurationError = error.message || 'ڕێکخستنی Supabase نادروستە.';
  }
}
