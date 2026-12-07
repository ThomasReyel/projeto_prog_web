
'use server'

import { createClient } from '@/lib/supabase/server'

export async function cadastrarAnimal(prevState, formData) {
  const supabase = await createClient()

  // Verifica a autenticação
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    return {
      error: 'Você precisa estar autenticado para cadastrar animais.',
      success: false,
    }
  }

  // Recupera os dados do formulário
  const nome = formData.get('nome')?.toString().trim()
  const tipo = formData.get('especie')?.toString()
  const raca = formData.get('raca')?.toString().trim() || null
  const sexo = formData.get('sexo')?.toString()
  const dataNascimento =
    formData.get('data_nascimento')?.toString() || null
  const observacoes =
    formData.get('observacoes')?.toString().trim() || null

  // Validação básica
  if (!nome || !tipo || !sexo) {
    return {
      error: 'Preencha todos os campos obrigatórios.',
      success: false,
    }
  }

  // Insere o animal no banco
  const { error } = await supabase.from('pets')
    .insert({
      nome,
      data_nascimento: dataNascimento,
      tipo,
      raca,
      sexo,
      observacoes,
      dono_id: user.id,
    })

  if (error) {
    console.error('Erro ao cadastrar animal:', error)

    return {
      error: 'Não foi possível cadastrar o animal.',
      success: false,
    }
  }

  return {
    error: null,
    success: true,
  }
}
