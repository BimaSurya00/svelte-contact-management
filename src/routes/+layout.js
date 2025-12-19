// src/routes/+page.js
export const ssr = false;
import { redirect } from "@sveltejs/kit";

// export function load() {
//   const token = localStorage.getItem("token");

//   // user belum login → ke halaman login
//   if (!token) {
//     throw redirect(302, "/login");
//   }

//   // user sudah login → ke dashboard contacts
//   throw redirect(302, "/dashboard/contacts");
// }
