
import { Suspense } from 'react'
import { connection } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { redirect, notFound } from 'next/navigation'
import PetDetails from './components/PetDetails'

async function PetConteudo({ params }) {
  // Aguarda uma requisição real
  await connection()

  // Obtém o ID dentro do Suspense
  const { id } = await params

  const supabase = await createClient()

  // Verifica o usuário autenticado
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Busca o pet pertencente ao usuário
  const { data: pet, error } = await supabase
    .from('pets')
    .select('*')
    .eq('id', id)
    .eq('dono_id', user.id)
    .maybeSingle()

  if (error) {
    console.error('Erro ao buscar pet:', error)
    throw new Error('Não foi possível carregar os dados do pet.')
  }

  if (!pet) {
    notFound()
  }

  return (
    <main>
      <h1 
        style = {{marginLeft: "8%", marginTop: "10px"}}
      >
        Detalhes do Pet</h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: '24px',
          alignItems: 'start',
        }}
      >
        <section>
          <PetDetails pet={pet} />
        </section>

        <section>
          <h2>Vacinas tomadas</h2>
          <p>Em breve: histórico de vacinação do pet.</p>
        </section>

        <section>
          <h2>Vacinas necessárias</h2>
          <p>Em breve: vacinas recomendadas para o pet.</p>
        </section>
      </div>
    </main>
  )
}

export default function PaginaDetalhesPet({ params }) {
  return (
    <Suspense fallback={<p>Carregando informações do pet...</p>}>
      <PetConteudo params={params} />
    </Suspense>
  )
}
