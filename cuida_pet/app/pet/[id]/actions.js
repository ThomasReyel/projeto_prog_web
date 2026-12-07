
'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function atualizarPetCampo(formData) {
  const supabase = await createClient()

  // Verifica o usuário autenticado
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    return {
      error: 'Você precisa estar autenticado.',
    }
  }

  // Recupera os dados enviados
  const petId = formData.get('petId')?.toString()
  const campo = formData.get('campo')?.toString()
  let valor = formData.get('valor')?.toString()

  if (!petId || !campo || valor === undefined) {
    return {
      error: 'Dados incompletos.',
    }
  }

  // Define quais atributos podem ser alterados
  const camposPermitidos = [
    'nome',
    'tipo',
    'raca',
    'sexo',
    'data_nascimento',
    'observacoes',
  ]

  if (!camposPermitidos.includes(campo)) {
    return {
      error: 'Atributo não permitido para alteração.',
    }
  }

  // Valida o valor de acordo com o atributo
  switch (campo) {
    case 'nome':
      valor = valor.trim()

      if (!valor) {
        return { error: 'O nome não pode ficar vazio.' }
      }
      break

    case 'tipo':
      if (!['cachorro', 'gato'].includes(valor)) {
        return { error: 'Tipo de pet inválido.' }
      }
      break

    case 'sexo':
      if (
        valor &&
        !['macho', 'femea', 'nao_informado'].includes(valor)
      ) {
        return { error: 'Sexo inválido.' }
      }

      valor = valor || null
      break

    case 'data_nascimento': {
      if (!valor) {
        return { error: 'Informe a data de nascimento.' }
      }

      const data = new Date(`${valor}T00:00:00`)

      if (
        Number.isNaN(data.getTime()) ||
        data.toISOString().slice(0, 10) !== valor
      ) {
        return { error: 'Data de nascimento inválida.' }
      }

      if (valor > new Date().toISOString().slice(0, 10)) {
        return {
          error: 'A data de nascimento não pode ser futura.',
        }
      }
      break
    }

    case 'raca':
    case 'observacoes':
      valor = valor.trim() || null
      break
  }

  // Atualiza somente o atributo solicitado
  const { error } = await supabase
    .from('pets')
    .update({
      [campo]: valor,
    })
    .eq('id', petId)
    .eq('dono_id', user.id)

  if (error) {
    console.error('Erro ao atualizar pet:', error)

    return {
      error: 'Não foi possível atualizar o atributo.',
    }
  }

  // Atualiza os dados da página
  revalidatePath(`/pet/${petId}`)

  return {
    error: null,
  }
}

export async function adicionarVacina(petId, vacinaId) {
  const supabase = await createClient()

  const { data: { user }, error: authError,} = await supabase.auth.getUser()

  if (authError || !user) {
    return { error: 'Você precisa estar autenticado.' }
  }

  // Verifica se o pet pertence ao usuário.
  const { data: pet, error: petError } = await supabase
    .from('pets')
    .select('id, tipo')
    .eq('id', petId)
    .eq('dono_id', user.id)
    .maybeSingle()

  if (petError || !pet) {
    return { error: 'Pet não encontrado.' }
  }

  // Verifica se a vacina existe e é compatível com o pet.
  const { data: vacina, error: vacinaError } = await supabase
    .from('vacinas')
    .select('id')
    .eq('id', vacinaId)
    .eq('ativa', true)
    .in('especie_alvo', [pet.tipo, 'ambos'])
    .maybeSingle()

  if (vacinaError || !vacina) {
    return { error: 'Vacina não encontrada ou incompatível com o pet.' }
  }

  // Obtém a data atual no fuso horário brasileiro.
  const hoje = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
  }).format(new Date())

  // Registra a aplicação.
  const { error } = await supabase
    .from('pet_vacinas')
    .insert({
      pet_id: petId,
      vacina_id: vacinaId,
      data: hoje,
      dose: 'Dose registrada',
    })

  if (error) {
    console.error('Erro ao adicionar vacina:', error)
    return { error: 'Não foi possível registrar a vacina.' }
  }

  revalidatePath(`/pet/${petId}`)

  return { error: null }
}

export async function removerVacina(registroId, petId) {
  const supabase = await createClient()

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    return { error: 'Você precisa estar autenticado.' }
  }

  // Verifica se o pet pertence ao usuário.
  const { data: pet, error: petError } = await supabase
    .from('pets')
    .select('id')
    .eq('id', petId)
    .eq('dono_id', user.id)
    .maybeSingle()

  if (petError || !pet) {
    return { error: 'Pet não encontrado.' }
  }

  // Remove somente o registro pertencente ao pet.
  const { error } = await supabase
    .from('pet_vacinas')
    .delete()
    .eq('id', registroId)
    .eq('pet_id', petId)

  if (error) {
    console.error('Erro ao remover vacina:', error)
    return { error: 'Não foi possível remover o registro.' }
  }

  revalidatePath(`/pet/${petId}`)

  return { error: null }
}

