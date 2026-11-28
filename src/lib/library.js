import data from "../data/library.json";
import { supabase } from "./supabase";

export const baseItems = data;

export function normalize(text = "") {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[إأآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه");
}

export async function getCustomItems() {
  const { data: rows, error } = await supabase
    .from("library_items")
    .select("id, category, year, title, summary, content")
    .order("created_at", { ascending: false });

  if (error) return [];
  return rows ?? [];
}

export async function addLibraryItem(item) {
  const { error } = await supabase.from("library_items").insert(item);
  if (error) throw new Error("SAVE_FAILED");
}

export function downloadItem(item, lang) {
  const text = `${item.title[lang]}\n\n${item.summary[lang]}\n\n${item.content[lang]}\n`;
  const blob = new Blob(["\ufeff" + text], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${item.id}-${lang}.txt`;
  link.click();
  URL.revokeObjectURL(url);
}