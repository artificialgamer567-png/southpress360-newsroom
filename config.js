
const SUPABASE_URL = "https://xbftwboajtylgomahvtd.supabase.co";
const SUPABASE_KEY = "sb_publishable_VG8i8n79mryoIH7zK-THnQ_x_v9ZwrA";

window.SUPABASE_URL = SUPABASE_URL;
window.SUPABASE_KEY = SUPABASE_KEY;

window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
