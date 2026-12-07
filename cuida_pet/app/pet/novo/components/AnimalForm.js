
'use client'

import { useActionState } from 'react'
import { cadastrarAnimal } from '../actions'

const estadoInicial = {
  error: null,
  success: false,
}

export default function AnimalForm() {
  const [state, formAction, pending] = useActionState(
    cadastrarAnimal,
    estadoInicial
  )

    const styles = {
        form: {
            maxWidth: '520px',
            margin: '2rem auto',
            padding: '2rem',
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
            border: '1px solid #e5e7eb',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.15rem',
            fontFamily: 'system-ui, -apple-system, sans-serif',
        },
        row: {
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1rem',
        },
        field: {
            display: 'flex',
            flexDirection: 'column',
            gap: '0.4rem',
        },
        label: {
            fontSize: '0.875rem',
            fontWeight: '600',
            color: '#374151',
        },
        input: {
            width: '100%',
            padding: '0.65rem 0.85rem',
            fontSize: '0.95rem',
            color: '#111827',
            backgroundColor: '#f9fafb',
            border: '1px solid #d1d5db',
            borderRadius: '8px',
            outline: 'none',
            boxSizing: 'border-box',
        },
        textarea: {
            width: '100%',
            padding: '0.65rem 0.85rem',
            fontSize: '0.95rem',
            color: '#111827',
            backgroundColor: '#f9fafb',
            border: '1px solid #d1d5db',
            borderRadius: '8px',
            outline: 'none',
            resize: 'vertical',
            fontFamily: 'inherit',
            boxSizing: 'border-box',
        },
        alertError: {
            margin: 0,
            padding: '0.75rem 1rem',
            borderRadius: '8px',
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            color: '#b91c1c',
            fontSize: '0.875rem',
            fontWeight: '500',
        },
        alertSuccess: {
            margin: 0,
            padding: '0.75rem 1rem',
            borderRadius: '8px',
            backgroundColor: '#f0fdf4',
            border: '1px solid #bbf7d0',
            color: '#15803d',
            fontSize: '0.875rem',
            fontWeight: '500',
        },
        buttonDisabled: {
            backgroundColor: '#86efac',
            cursor: 'not-allowed',
        },
    }

    return (
        <form action={formAction} style={styles.form}>
            <div style={styles.field}>
            <label htmlFor="nome" style={styles.label}>
                Nome do animal:
            </label>
            <input
                type="text"
                id="nome"
                name="nome"
                placeholder="Ex: Rex"
                required
                style={styles.input}
            />
            </div>

            <div style={styles.row}>
            <div style={styles.field}>
                <label htmlFor="especie" style={styles.label}>
                Espécie:
                </label>
                <select id="especie" name="especie" required style={styles.input}>
                <option value="">Selecione</option>
                <option value="cachorro">Cachorro</option>
                <option value="gato">Gato</option>
                </select>
            </div>

            

            <div style={styles.field}>
                <label htmlFor="raca" style={styles.label}>
                Raça:
                </label>
                <input
                type="text"
                id="raca"
                name="raca"
                placeholder="Ex: Labrador"
                style={styles.input}
                />
            </div>
            </div>

            <div style={styles.row}>
            <div style={styles.field}>
                <label htmlFor="sexo" style={styles.label}>
                Sexo:
                </label>
                <select id="sexo" name="sexo" required style={styles.input}>
                <option value="">Selecione</option>
                <option value="macho">Macho</option>
                <option value="femea">Fêmea</option>
                <option value="nao_informado">Não informado</option>
                </select>
            </div>

            </div>

            <div style={styles.field}>
            <label htmlFor="data_nascimento" style={styles.label}>
                Data de nascimento:
            </label>
            <input
                type="date"
                id="data_nascimento"
                name="data_nascimento"
                style={styles.input}
            />
            </div>

            <div style={styles.field}>
            <label htmlFor="observacoes" style={styles.label}>
                Observações:
            </label>
            <textarea
                id="observacoes"
                name="observacoes"
                placeholder="Informações adicionais sobre o animal"
                rows={4}
                style={styles.textarea}
            />
            </div>

            {state?.error && (
            <p role="alert" style={styles.alertError}>
                Erro: {state.error}
            </p>
            )}

            {state?.success && (
            <p role="status" style={styles.alertSuccess}>
                Animal cadastrado com sucesso!
            </p>
            )}

            <button
            type="submit"
            disabled={pending}
            className="btn-primary"
            >
            {pending ? 'Cadastrando...' : 'Cadastrar animal'}
            </button>
        </form>
    )
}
