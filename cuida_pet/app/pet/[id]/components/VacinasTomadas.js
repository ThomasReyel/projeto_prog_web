
import { removerVacina } from '../actions'

export default function VacinasTomadas({ historico, pet }) {
  return (
    <section style={{ minWidth: 0 }}>
      <h2 style={{
        fontSize: '21px',
        margin: '0 0 18px',
        paddingBottom: '12px',
        borderBottom: '2px solid #e5e7eb'
      }}>
        Vacinas tomadas
      </h2>

      {historico.length === 0 ? (
        <p style={{
          color: '#6b7280',
          fontSize: '14px',
          padding: '16px',
          backgroundColor: '#f9fafb',
          borderRadius: '8px'
        }}>
          Nenhuma vacina registrada para este pet.
        </p>)
        : (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '14px'
        }}>
          {historico.map((registro) => (
            <article
              key={registro.id}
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
                {registro.vacina?.nome}
              </h3>

              <p style={{ fontSize: '14px', margin: '7px 0' }}>
                <strong>Dose:</strong> {registro.dose}
              </p>

              <p style={{ fontSize: '14px', margin: '7px 0' }}>
                <strong>Data:</strong>{' '}
                {new Date(`${registro.data}T00:00:00`).toLocaleDateString('pt-BR')}
              </p>

              {registro.local && (
                <p style={{ fontSize: '14px', margin: '7px 0' }}>
                  <strong>Local:</strong> {registro.local}
                </p>
              )}

              {registro.observacoes && (
                <p style={{ fontSize: '14px', margin: '7px 0' }}>
                  <strong>Observações:</strong> {registro.observacoes}
                </p>
              )}

              <form action={removerVacina.bind(null, registro.id, pet.id)}>
                <button
                  type="submit"
                  style={{
                    display: 'block',
                    width: '100%',
                    marginTop: '14px',
                    padding: '10px',
                    border: 'none',
                    borderRadius: '7px',
                    backgroundColor: '#dc2626',
                    color: '#fff',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Tirar vacina
                </button>
              </form>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
