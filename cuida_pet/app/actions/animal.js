"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function deleteAnimalAction(formData) {
  const id = formData.get("id");

  if (!id) {
    throw new Error("ID do animal não informado.");
  }

  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { error } = await supabase
    .from("pets")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    throw new Error("Não foi possível excluir o animal.");
  }

  revalidatePath("/dashboard");
  redirect("/dashboard");
}