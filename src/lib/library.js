import data from "../data/library.json";

const STORAGE_KEY = "law_library_custom";

export function normalize(text = "") {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[إأآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه");
}

export function getCustomItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getLibraryItems() {
  return [...getCustomItems(), ...data];
}

export function addLibraryItem(item) {
  const newItem = { ...item, id: `custom-${Date.now()}` };
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([newItem, ...getCustomItems()])
    );
  } catch {
    throw new Error("STORAGE_FAILED");
  }
  return newItem;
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