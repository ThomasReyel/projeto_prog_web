
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { atualizarPetCampo } from '../actions'

export default function PetDetails({ pet }) {
  const router = useRouter()

  const [campoEditando, setCampoEditando] = useState(null)
  const [erro, setErro] = useState(null)
  const [salvando, setSalvando] = useState(false)

  const campos = [
    {
      nome: 'nome',
      titulo: 'Nome',
      valor: pet.nome,
      tipo: 'text',
      obrigatorio: true,
    },
    {
      nome: 'tipo',
      titulo: 'Tipo',
      valor: pet.tipo,
      tipo: 'select',
      opcoes: [
        { valor: 'cachorro', texto: 'Cachorro' },
        { valor: 'gato', texto: 'Gato' },
      ],
      obrigatorio: true,
    },
    {
      nome: 'raca',
      titulo: 'Raça',
      valor: pet.raca || '',
      tipo: 'text',
    },
    {
      nome: 'sexo',
      titulo: 'Sexo',
      valor: pet.sexo || '',
      tipo: 'select',
      opcoes: [
        { valor: 'macho', texto: 'Macho' },
        { valor: 'femea', texto: 'Fêmea' },
        { valor: 'nao_informado', texto: 'Não informado' },
      ],
    },
    {
      nome: 'data_nascimento',
      titulo: 'Data de nascimento',
      valor: pet.data_nascimento,
      tipo: 'date',
      obrigatorio: true,
    },
    {
      nome: 'observacoes',
      titulo: 'Observações',
      valor: pet.observacoes || '',
      tipo: 'textarea',
    },
  ]

  async function salvarAlteracao(formData) {
    setErro(null)
    setSalvando(true)

    try {
      const resultado = await atualizarPetCampo(formData)

      if (resultado.error) {
        setErro(resultado.error)
        return
      }

      setCampoEditando(null)
      router.refresh()
    } catch (error) {
      setErro('Ocorreu um erro ao atualizar o pet.')
      console.error(error)
    } finally {
      setSalvando(false)
    }
  }

  function formatarData(data) {
    if (!data) return 'Não informado'

    const [ano, mes, dia] = data.split('-')
    return `${dia}/${mes}/${ano}`
  }

  function formatarValor(campo) {
    if (!campo.valor) return 'Não informado'

    if (campo.nome === 'data_nascimento') {
      return formatarData(campo.valor)
    }

    if (campo.nome === 'tipo') {
      return campo.valor === 'cachorro' ? 'Cachorro' : 'Gato'
    }

    if (campo.nome === 'sexo') {
      const sexos = {
        macho: 'Macho',
        femea: 'Fêmea',
        nao_informado: 'Não informado',
      }

      return sexos[campo.valor] || 'Não informado'
    }

    return campo.valor
  }

  return (
    <div
      style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '20px',
        display: "flex",
        flexDirection: "column",
        justifyContent: "center"
      }}
    >
      <h2>Informações do pet</h2>

      {campos.map((campo) => (
        <div
          key={campo.nome}
          style={{
            borderBottom: '1px solid #eee',
            padding: '12px 0',
          }}
        >
          <strong>{campo.titulo}:</strong>

          {campoEditando === campo.nome ? (
            <form action={salvarAlteracao}>
              <input
                type="hidden"
                name="petId"
                value={pet.id}
              />

              <input
                type="hidden"
                name="campo"
                value={campo.nome}
              />

              <div style={{ marginTop: '8px' }}>
                {campo.tipo === 'select' ? (
                  <select
                    name="valor"
                    defaultValue={campo.valor}
                    required={campo.obrigatorio}
                  >
                    <option value="">Selecione</option>

                    {campo.opcoes.map((opcao) => (
                      <option
                        key={opcao.valor}
                        value={opcao.valor}
                      >
                        {opcao.texto}
                      </option>
                    ))}
                  </select>
                ) : campo.tipo === 'textarea' ? (
                  <textarea
                    name="valor"
                    defaultValue={campo.valor}
                    rows={4}
                  />
                ) : (
                  <input
                    type={campo.tipo}
                    name="valor"
                    defaultValue={campo.valor}
                    required={campo.obrigatorio}
                  />
                )}
              </div>

              <div style={{ marginTop: '8px' }}>
                <button type="submit" disabled={salvando}>
                  {salvando ? 'Salvando...' : 'Salvar'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCampoEditando(null)
                    setErro(null)
                  }}
                  disabled={salvando}
                  style={{ marginLeft: '8px' }}
                >
                  Cancelar
                </button>
              </div>
            </form>
          ) : (
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                marginTop: '6px',
              }}
            >
              <span style={{ whiteSpace: 'pre-wrap' }}>
                {formatarValor(campo)}
              </span>

              <button
                type="button"
                onClick={() => {
                  setErro(null)
                  setCampoEditando(campo.nome)
                }}
                style={{
                    backgroundColor: '#f59e0b',
                    color: '#1f2937',
                    padding: '0.6rem 1.25rem',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    border: '1px solid #d97706',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.08)',
                }}
                >
                Alterar
              </button>
            </div>
          )}
        </div>
      ))}

      <div style={{ marginTop: '16px' }}>
        <h3>Cadastrado em: <b>{new Date(pet.criado_em).toLocaleString('pt-BR')}</b></h3>
      </div>

      {erro && (
        <p role="alert" style={{ color: 'red' }}>
          {erro}
        </p>
      )}
    </div>
  )
}
