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
  console.log("ID recebido:", id);
  console.log("ID do usuário:", user.id);

  const { data, error } = await supabase
    .from("pets")
    .delete()
    .eq("id", id)
    .eq("dono_id", user.id)
    .select();

  console.log("Resultado:", data);
  console.log("Erro:", error);
  if (error) {
    console.error("Erro ao excluir animal:", error);
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
  redirect("/dashboard");
}