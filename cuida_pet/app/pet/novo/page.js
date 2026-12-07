
import { Suspense } from 'react'
import { connection } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import AnimalForm from './components/AnimalForm'


async function CadastroConteudo() {
  // Aguarda uma requisição real.
  // Esta chamada precisa ficar dentro do Suspense.
  await connection()

  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect('/login')
  }

  return (
    <main style = {{display:"flex", flexDirection: 'column', justifyContent: "center", alignItems: "center" }}>
      <br/>
      <h1>Cadastro de Animais</h1>
      <p>Preencha os dados abaixo para cadastrar um animal.</p>

      <AnimalForm />
    </main>
  )
}

export default function CadastroAnimais() {
  return (
    <Suspense fallback={<p>Carregando página...</p>}>
      <CadastroConteudo />
    </Suspense>
  )
}


