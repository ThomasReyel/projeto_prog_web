import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";
import { deleteAnimalAction } from "../actions/animals";

function calcularIdade(dataNascimento) {
  if (!dataNascimento) return "Não informada";

  const nascimento = new Date(`${dataNascimento}T00:00:00`);
  const hoje = new Date();

  let anos = hoje.getFullYear() - nascimento.getFullYear();
  let meses = hoje.getMonth() - nascimento.getMonth();

  if (hoje.getDate() < nascimento.getDate()) {
    meses--;
  }

  if (meses < 0) {
    anos--;
    meses += 12;
  }

  if (anos < 0) return "Data inválida";

  if (anos === 0 && meses === 0) {
    return "Menos de 1 mês";
  }

  if (anos === 0) {
    return `${meses} ${meses === 1 ? "mês" : "meses"}`;
  }

  if (meses === 0) {
    return `${anos} ${anos === 1 ? "ano" : "anos"}`;
  }

  return `${anos} ${anos === 1 ? "ano" : "anos"} e ${meses} ${
    meses === 1 ? "mês" : "meses"
  }`;
}

function formatarTipo(tipo) {
  const tipos = {
    cachorro: "Cachorro",
    gato: "Gato",
    dog: "Cachorro",
    cat: "Gato",
  };

  return tipos[tipo?.toLowerCase()] || tipo || "Não informado";
}

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: animais, error } = await supabase
    .from("pets")
    .select("id, nome, tipo, raca, data_nascimento")
    .eq("user_id", user.id)
    .order("nome", { ascending: true });

  if (error) {
    console.error("Erro ao buscar animais:", error.message);
  }

  const listaAnimais = animais || [];

  return (
    <main className="dashboard-container">
      <section className="dashboard-content">
        <div className="dashboard-heading">
          <div>
            <h1>Meus animais</h1>
            <p>
              Acompanhe seus pets e mantenha as vacinações em dia.
            </p>
          </div>

          <Link href="/animais/novo" className="dashboard-add-button">
            + Novo animal
          </Link>
        </div>

        {error ? (
          <div className="dashboard-message error-message">
            Não foi possível carregar seus animais. Tente novamente.
          </div>
        ) : listaAnimais.length === 0 ? (
          <div className="dashboard-empty">
            <span className="empty-icon">🐶</span>

            <h2>Nenhum animal cadastrado</h2>

            <p>
              Você ainda não cadastrou nenhum pet. Que tal adicionar
              seu primeiro companheiro?
            </p>

            <Link href="/animais/novo" className="dashboard-add-button">
              Cadastrar meu primeiro animal
            </Link>
          </div>
        ) : (
          <div className="animals-table-wrapper">
            <table className="animals-table">
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Tipo</th>
                  <th>Raça</th>
                  <th>Idade</th>
                  <th>Ações</th>
                </tr>
              </thead>

              <tbody>
                {listaAnimais.map((animal) => (
                  <tr key={animal.id}>
                    <td>
                      <Link
                        href={`/animais/${animal.id}`}
                        className="animal-name-link"
                      >
                        {animal.nome}
                      </Link>
                    </td>

                    <td>{formatarTipo(animal.tipo)}</td>

                    <td>{animal.raca || "Não informada"}</td>

                    <td>{calcularIdade(animal.data_nascimento)}</td>

                    <td>
                      <div className="animal-actions">
                        <Link
                          href={`/animais/${animal.id}/editar`}
                          className="animal-edit-button"
                        >
                          Alterar
                        </Link>

                        <form action={deleteAnimalAction}>
                          <input
                            type="hidden"
                            name="id"
                            value={animal.id}
                          />

                          <button
                            type="submit"
                            className="animal-delete-button"
                          >
                            Excluir
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}