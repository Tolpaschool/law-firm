import { config } from "../config";

const KEY = "law_admin_session";

export function isAdminLoggedIn() {
  try {
    return sessionStorage.getItem(KEY) === "true";
  } catch {
    return false;
  }
}

export function loginAdmin(password) {
  if (password !== config.adminPassword) return false;
  try {
    sessionStorage.setItem(KEY, "true");
  } catch {
    /* تجاهل الخطأ */
  }
  return true;
}

export function logoutAdmin() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* تجاهل الخطأ */
  }
}