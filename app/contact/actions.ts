"use server";

import { redirect } from "next/navigation";
import { getSupabaseServerClient } from "@/lib/supabase";

export async function submitContact(formData: FormData) {
  const payload = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    company: String(formData.get("company") ?? "").trim(),
    interest: String(formData.get("interest") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  if (!payload.name || !payload.email || !payload.message) {
    redirect("/contact?status=missing");
  }

  const supabase = getSupabaseServerClient();

  if (!supabase) {
    redirect("/contact?status=env");
  }

  const { error } = await supabase.from("contact_submissions").insert(payload);

  if (error) {
    redirect("/contact?status=error");
  }

  redirect("/contact?status=sent");
}
