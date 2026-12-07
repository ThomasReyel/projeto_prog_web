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

  const { data, error } = await supabase
    .from("pets")
    .delete()
    .eq("id", id)
    .eq("dono_id", user.id)
    .select();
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

    console.log("Pet recebido:", id);
    console.log("Usuário autenticado:", user.id);

    const { data, error } = await supabase
      .from("pets")
      .delete()
      .eq("id", id)
      .eq("dono_id", user.id)
      .select();

    if (error) {
      console.error("Erro Supabase:", {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });

      throw new Error(`Erro ao excluir: ${error.message}`);
    }

    if (!data || data.length === 0) {
      console.error("Nenhum registro foi excluído.");

      throw new Error(
        "Animal não encontrado ou você não possui permissão para excluí-lo."
      );
    }

    revalidatePath("/dashboard");
    redirect("/dashboard");
  }