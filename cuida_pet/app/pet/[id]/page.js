
import { Suspense } from 'react'
import { connection } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { redirect, notFound } from 'next/navigation'
import PetDetails from './components/PetDetails'
import VacinasTomadas from './components/VacinasTomadas'
import VacinasNecessarias from './components/VacinasNecessarias'

const hojeUTC = () => new Date().toISOString().slice(0, 10)

function adicionarPeriodo(dataStr, valor, unidade) {
  const [ano, mes, dia] = dataStr.split('-').map(Number)
  const data = new Date(Date.UTC(ano, mes - 1, dia))
  const qtd = Number(valor)

  if (unidade === 'dias' || unidade === 'semanas') {
    data.setUTCDate(data.getUTCDate() + (unidade === 'semanas' ? qtd * 7 : qtd))
  } else {
    const mesesParaSomar = unidade === 'anos' ? qtd * 12 : qtd
    data.setUTCDate(1)
    data.setUTCMonth(data.getUTCMonth() + mesesParaSomar)
    const ultimoDia = new Date(Date.UTC(data.getUTCFullYear(), data.getUTCMonth() + 1, 0)).getUTCDate()
    data.setUTCDate(Math.min(dia, ultimoDia))
  }

  return data.toISOString().slice(0, 10)
}

function vacinaEstaPendente(pet, vacina, historico) {
  const dataIdadeMinima = adicionarPeriodo(
    pet.data_nascimento,
    vacina.idade_minima_valor,
    vacina.idade_minima_unidade
  )

  if (hojeUTC() < dataIdadeMinima) return false
  if (historico.length === 0) return true
  if (!vacina.periodicidade_valor || !vacina.periodicidade_unidade) return false

  const proximaDose = adicionarPeriodo(
    historico[0].data,
    vacina.periodicidade_valor,
    vacina.periodicidade_unidade
  )

  return hojeUTC() >= proximaDose
}

async function PetConteudo({ params }) {
  await connection()
  const { id } = await params
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: pet, error: petError } = await supabase
    .from('pets')
    .select('*')
    .eq('id', id)
    .eq('dono_id', user.id)
    .maybeSingle()

  if (petError) throw new Error('Não foi possível carregar os dados do pet.')
  if (!pet) notFound()

  // Busca histórico e catálogo de vacinas em paralelo
  const [
    { data: historico, error: historicoError },
    { data: vacinas, error: vacinasError },
  ] = await Promise.all([
    supabase
      .from('pet_vacinas')
      .select('id, vacina_id, data, dose, local, observacoes, vacina:vacinas (id, nome, categoria)')
      .eq('pet_id', pet.id)
      .order('data', { ascending: false }),
    supabase
      .from('vacinas')
      .select('*')
      .eq('ativa', true)
      .in('especie_alvo', [pet.tipo, 'ambos']),
  ])

  if (historicoError || vacinasError) {
    throw new Error('Não foi possível carregar os dados de vacinação.')
  }

    const historicoPorVacina = historico.reduce((acc, item) => {
    (acc[item.vacina_id] ??= []).push(item)
    return acc
    }, {})

  const vacinasNecessarias = vacinas.filter((vacina) =>
    vacinaEstaPendente(pet, vacina, historicoPorVacina[vacina.id] ?? [])
  )

  return (
    <main>
        <h1 style={{ marginLeft: '8%', marginTop: '10px' }}>Detalhes do Pet</h1>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: '24px',
          alignItems: 'start',
        }}>
            <PetDetails pet={pet} />
            <VacinasTomadas historico={historico} pet={pet} />
            <VacinasNecessarias
            vacinasNecessarias={vacinasNecessarias}
            historicoPorVacina={historicoPorVacina}
            pet={pet}/>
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