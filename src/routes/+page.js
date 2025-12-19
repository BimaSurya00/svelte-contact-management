// src/routes/+page.js
export const ssr = false;
import { redirect } from "@sveltejs/kit";

export function load() {
  const token = localStorage.getItem("token");

  if (!token) {
    throw redirect(302, "/login");
  }

  throw redirect(302, "/dashboard/contacts");
}
