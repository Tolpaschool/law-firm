import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  "https://uslotywyzyxqnbwtqqoc.supabase.co";

const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_BWUTIP3Yq6r1uCswc6hXuQ_Om2E2DDF";

export const supabase = createClient(supabaseUrl, supabaseKey);
