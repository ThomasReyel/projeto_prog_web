
import { adicionarVacina } from '../actions'

export default function VacinasNecessarias({
  vacinasNecessarias,
  historicoPorVacina,
  pet
}) {
  return (
    <section style={{ minWidth: 0 }}>
      <h2 style={{
        fontSize: '21px',
        margin: '0 0 18px',
        paddingBottom: '12px',
        borderBottom: '2px solid #e5e7eb'
      }}>
        Vacinas necessárias
      </h2>

      {vacinasNecessarias.length === 0 ? (
        <p style={{
          color: '#6b7280',
          fontSize: '14px',
          padding: '16px',
          backgroundColor: '#f9fafb',
          borderRadius: '8px'
        }}>
          Não há vacinas pendentes identificadas para este pet.
        </p>
      ) : (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '14px'
        }}>
          {vacinasNecessarias.map((vacina) => {
            const registros = historicoPorVacina[vacina.id] || []
            const tomouAntes = registros.length > 0

            return (
              <article
                key={vacina.id}
                style={{
                  boxSizing: 'border-box',
                  width: '100%',
                  padding: '16px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '10px',
                  backgroundColor: '#fff',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.04)'
                }}
              >
                <h3 style={{
                  fontSize: '17px',
                  margin: '0 0 12px'
                }}>
                  {vacina.nome}
                </h3>

                {vacina.descricao && (
                  <p style={{ fontSize: '14px', margin: '7px 0' }}>
                    {vacina.descricao}
                  </p>
                )}

                {vacina.categoria && (
                  <p style={{ fontSize: '14px', margin: '7px 0' }}>
                    <strong>Categoria:</strong> {vacina.categoria}
                  </p>
                )}

                <p style={{ fontSize: '14px', margin: '7px 0' }}>
                  <strong>Idade mínima:</strong>{' '}
                  {vacina.idade_minima_valor} {vacina.idade_minima_unidade}
                </p>

                <p style={{ fontSize: '14px', margin: '7px 0' }}>
                  <strong>Periodicidade:</strong>{' '}
                  {vacina.periodicidade_valor
                    ? `${vacina.periodicidade_valor} ${vacina.periodicidade_unidade}`
                    : 'Não informada'}
                </p>

                <span style={{
                  display: 'inline-block',
                  marginTop: '10px',
                  padding: '5px 9px',
                  borderRadius: '6px',
                  backgroundColor: '#fef3c7',
                  color: '#92400e',
                  fontSize: '12px',
                  fontWeight: '600'
                }}>
                  {tomouAntes ? 'Reforço pendente' : 'Ainda não aplicada'}
                </span>

                <form action={adicionarVacina.bind(null, pet.id, vacina.id)}>
                  <button
                    type="submit"
                    style={{
                      display: 'block',
                      width: '100%',
                      marginTop: '14px',
                      padding: '10px',
                      border: 'none',
                      borderRadius: '7px',
                      backgroundColor: '#16a34a',
                      color: '#fff',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    Adicionar vacina
                  </button>
                </form>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
