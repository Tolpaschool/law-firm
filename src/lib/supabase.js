import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!url || !key) {
  console.error("Supabase env variables are missing. Check your .env file.");
}

export const supabase = createClient(
  url || "http://localhost:54321",
  key || "missing-key"
);