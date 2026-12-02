
-- =====================================================
-- 1. TABELA DE PERFIS
-- Complementa os dados do usuário autenticado.
-- As credenciais ficam em auth.users, gerenciada
-- pelo Supabase Auth.
-- =====================================================

CREATE TABLE public.perfis (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    nome VARCHAR(100) NOT NULL,
    criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- =====================================================
-- 2. TABELA DE PETS
-- Armazena os animais cadastrados pelos usuários.
-- =====================================================

CREATE TABLE public.pets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    dono_id UUID NOT NULL REFERENCES public.perfis(id) ON DELETE CASCADE,
    nome VARCHAR(100) NOT NULL,
    data_nascimento DATE NOT NULL,
    tipo VARCHAR(20) NOT NULL,
    raca VARCHAR(100),
    sexo VARCHAR(20),
    observacoes TEXT,
    criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT pets_tipo_check
        CHECK (tipo IN ('cachorro', 'gato')),

    CONSTRAINT pets_sexo_check
        CHECK (sexo IS NULL OR sexo IN ('macho', 'femea', 'nao_informado')),

    CONSTRAINT pets_data_nascimento_check
        CHECK (data_nascimento <= CURRENT_DATE)
);


-- =====================================================
-- 3. TABELA DE VACINAS
-- Catálogo de vacinas disponíveis no sistema.
-- =====================================================

CREATE TABLE public.vacinas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome VARCHAR(150) NOT NULL,
    descricao TEXT,

    idade_minima_valor NUMERIC(8,2) NOT NULL,
    idade_minima_unidade VARCHAR(20) NOT NULL,

    periodicidade_valor INTEGER,
    periodicidade_unidade VARCHAR(20),

    especie_alvo VARCHAR(20) NOT NULL,
    categoria VARCHAR(100),
    ativa BOOLEAN NOT NULL DEFAULT TRUE,

    criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT vacinas_idade_minima_check
        CHECK (idade_minima_valor >= 0),

    CONSTRAINT vacinas_idade_unidade_check
        CHECK (
            idade_minima_unidade IN ('dias', 'semanas', 'meses', 'anos')
        ),

    CONSTRAINT vacinas_periodicidade_check
        CHECK (
            (periodicidade_valor IS NULL AND periodicidade_unidade IS NULL)
            OR
            (periodicidade_valor > 0 AND periodicidade_unidade IN ('dias', 'meses', 'anos'))
        ),

    CONSTRAINT vacinas_especie_check
        CHECK (especie_alvo IN ('cachorro', 'gato', 'ambos'))
);


-- =====================================================
-- 4. TABELA PET_VACINAS
-- Registra as aplicações de vacinas realizadas nos pets.
-- =====================================================

CREATE TABLE public.pet_vacinas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pet_id UUID NOT NULL REFERENCES public.pets(id) ON DELETE CASCADE,
    vacina_id UUID NOT NULL REFERENCES public.vacinas(id) ON DELETE RESTRICT,

    data DATE NOT NULL,
    dose VARCHAR(50) NOT NULL,
    local VARCHAR(150),
    observacoes TEXT,

    criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT pet_vacinas_data_check
        CHECK (data <= CURRENT_DATE)
);


-- =====================================================
-- 5. ÍNDICES
-- Melhoram o desempenho das consultas mais frequentes.
-- =====================================================

CREATE INDEX idx_pets_dono_id
    ON public.pets(dono_id);

CREATE INDEX idx_pet_vacinas_pet_id
    ON public.pet_vacinas(pet_id);

CREATE INDEX idx_pet_vacinas_vacina_id
    ON public.pet_vacinas(vacina_id);

CREATE INDEX idx_pet_vacinas_data
    ON public.pet_vacinas(data);

CREATE INDEX idx_vacinas_especie
    ON public.vacinas(especie_alvo);


-- =====================================================
-- 6. CRIAÇÃO AUTOMÁTICA DO PERFIL
-- Quando um usuário é cadastrado pelo Supabase Auth,
-- um registro correspondente é criado em public.perfis.
-- =====================================================

CREATE OR REPLACE FUNCTION public.criar_perfil_usuario()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
    INSERT INTO public.perfis (id, nome)
    VALUES (
        NEW.id,
        COALESCE(
            NULLIF(NEW.raw_user_meta_data ->> 'nome', ''),
            NULLIF(NEW.raw_user_meta_data ->> 'name', ''),
            'Usuário'
        )
    );

    RETURN NEW;
END;
$$;

CREATE TRIGGER trigger_criar_perfil_usuario
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION public.criar_perfil_usuario();


-- =====================================================
-- 7. HABILITAR ROW LEVEL SECURITY (RLS)
-- Protege os dados de cada usuário.
-- =====================================================

ALTER TABLE public.perfis ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vacinas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pet_vacinas ENABLE ROW LEVEL SECURITY;


-- =====================================================
-- 8. POLÍTICAS RLS - PERFIS
-- Cada usuário pode consultar e alterar seu próprio perfil.
-- =====================================================

CREATE POLICY "Usuario consulta seu perfil"
ON public.perfis
FOR SELECT
TO authenticated
USING (id = (SELECT auth.uid()));

CREATE POLICY "Usuario atualiza seu perfil"
ON public.perfis
FOR UPDATE
TO authenticated
USING (id = (SELECT auth.uid()))
WITH CHECK (id = (SELECT auth.uid()));


-- =====================================================
-- 9. POLÍTICAS RLS - PETS
-- Cada usuário pode gerenciar somente seus próprios pets.
-- =====================================================

CREATE POLICY "Usuario gerencia seus pets"
ON public.pets
FOR ALL
TO authenticated
USING (dono_id = (SELECT auth.uid()))
WITH CHECK (dono_id = (SELECT auth.uid()));


-- =====================================================
-- 10. POLÍTICAS RLS - VACINAS
-- Usuários autenticados podem consultar o catálogo.
-- Alterações no catálogo ficam restritas à administração.
-- =====================================================

CREATE POLICY "Usuarios consultam vacinas ativas"
ON public.vacinas
FOR SELECT
TO authenticated
USING (ativa = TRUE);


-- =====================================================
-- 11. POLÍTICAS RLS - PET_VACINAS
-- O usuário só pode gerenciar aplicações dos seus pets.
-- =====================================================

CREATE POLICY "Usuario gerencia vacinas dos seus pets"
ON public.pet_vacinas
FOR ALL
TO authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.pets
        WHERE pets.id = pet_vacinas.pet_id
          AND pets.dono_id = (SELECT auth.uid())
    )
)
WITH CHECK (
    EXISTS (
        SELECT 1
        FROM public.pets
        WHERE pets.id = pet_vacinas.pet_id
          AND pets.dono_id = (SELECT auth.uid())
    )
);
