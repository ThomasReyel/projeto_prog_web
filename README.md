# projeto_prog_web
Projeto acadêmico feito para a matérias de Programação web do curso de sistemas de informação da UFRN

# Principais Prompts do projeto

## Estrutura do projeto
### 1º PROMPT
OBS: Ele já tinha o contexto do link do site que tinha as receitas

Mini documento de visão:

Ideia: Sistema de controle pessoal de vacinação de pet
Tecnologia: Next (back e front) e Supabase (postgresql)
Escopo: controle PESSOAL de animais domésticos (cães e gatos)

Requisito funcinais
RF1 - Cadastro de usuário
RF2 - Login de usuário
RF3 - CRUD de PET
RF4 - Cadastro de vacinação de PET

Requisitos não funcionais
RNF1 - Sistema verifica e informa (na tela de detalhes de animal) quais estão pendentes para o PET tomar
RNF2 - Sistema verifica e informa se alguma vacina períodica ainda está pendente.

OBS Sistema faz essas verificações com base na idade do animal e da idade mínima das vacinas

Banco de dados
Modelo Relacinal (em mermaid):
```mermaid
erDiagram
  PETS }o--|| DONOS : possui
  PET_VACINAS }O--|| VACINAS : possui
  PETS ||--O{ PET_VACINAS : vacinou

  DONOS {
    int id PK
    string nome
    string email
    string senha
  }
  PETS {
    int id PK
    int dono_id FK
    string nome
    int idade
    string tipo
    string raça
  }
PET_VACINAS {
    int id PK
    int vacina_id FK
    int pet_id FK
    date data
    string dose
    string local
  }
VACINAS {
    int id PK
    string nome
    int idade_minima
    int periodicidade
    string espécie_alvo
    string catégoria
  }
```

ESTRUTURA BASE
src/
├── app/
│   ├── layout.js
│   ├── page.js
│   │
│   ├── login/
│   │   └── page.js
│   │
│   ├── cadastro/
│   │   └── page.js
│   │
│   ├── dashboard/
│   │   ├── page.js
│   │   └── loading.js
│   │
│   ├── animais/
│   │   ├── page.js
│   │   ├── novo/
│   │   │   └── page.js
│   │   └── [id]/
│   │       └── page.js
│   │
│   └── actions/
│       ├── auth.js
│       ├── animais.js
│       └── vacinas.js
│
├── components/
│   ├── Header.js
│   ├── Navbar.js
│   ├── AnimalCard.js
│   ├── VaccineCard.js
│   └── VaccineForm.js
│
├── lib/
│   └── supabase/
│       ├── client.js
│       └── server.js
│
└── utils/
    └── vaccineRules.js

Contexto: Tenho um projeto dessa mesma matéria em next. O projeto é um modulo de um sistema maior que serve como uma carteira de vacinação de PETs pessoal. Nos vamos cadastrar animais e fazer todo o controle de vacinação do animal. O sistema tem que verificar quais vacinas faltam para a idade/tipo (cachorro e gato), para mais informações use como base o mini documento de visão.

O que eu quero: Eu preciso de um checklist do que eu tenho que fazer para o projeto estar completo considerando o que eu já tenho do documento. Quero também que os assuntos mais importantes das receitas estejam nesse projeto, por exemplo, para API vamos utilizar serverActions; como as infos dos animais dificilmente mudam (exceto as vacinas) então também pode ser uma página estática. Configuração de banco também estará nesse conjunto.

## Estrutura do Banco de dados
### 1º Prompt
Crie os comandos sql DDL necessários para a criação das tabelas do projeto no SupaBase. Em seguida, faça o povoamento da tabela "vacinas" ao criar um código SQL que adicione 10 vacinas, 5 para gatos e 5 para cachorros.


## Sistema de Login
### 1º Prompt
Com base no contexto descrito anteriormente, eu quero produza o código das páginas de cadastro e de login. O cadastro vai solicitar nome, email e senha, já o login vai pedir apenas o email e senha. A tela inicial do projeto vai ser o login então eu quero que tenha um botão para levar a página de cadastro e vice-versa. Para o desing em geral use um palheta de cores claras com azul bebê sendo a cor principal. Produza também nessa mesma ideia a navbar e o rodapé.
OBS: toda a parte de configuração do supabase está pronta.

## Dashboard e Delete do animal
### 1º Prompt
Agora assim como fez com o login e o cadastro, faça a página de dashboard. O seu navbar será diferente, irá conter o nome do usuário junto com uma mensagem "olá,..."; ao invés do botão de criar a conta ele terá um botão para sair da conta e outra para cadastrar animal. Já na parte central do dashboard ele terá uma tabela com todos os animais cadastrados nele. Essa tabela vai conter nome, tipo, raça, idade, um botão para exclui e um para alterar. O nome do anima vai ser um link para a tela de detalhes do pet. Se não animal ele vai mostrar uma mensagem informando a falta de pets cadastrados. Siga a mesma palheta anterior, mas coloque um pouco mais de azul (exemplo, navbar, footer e a tabela em branco e o fundo azul) isso também serve para o css global.
### 2º Prompt
Tem um pequeno bug no navbar, se vc voltar para a tela de logim sem dar logout ou se eu entrar no site sem dar logout, o navbar é o mesmo de quando está logado. O navbar logado deve ser explicitamente para as telas pós logim, a tela de logim ou cadastro não podem ter esse navbar

## Cadastro de animal
### 1º
Comando 2: Agora, faça uma página de cadastro de animais, separando o formulário (que vai ser um componente) do resto da página. Também faça um arquivo server action com a action necessária para fazer o cadastro de animais. Garanta que somente usuários logados possam acessar essa página. Faça os arquivos em js

## Detalhes e Alterar Animal
### 1º Prompt
Agora faça uma página de "detalhes de um pet", essa página vai mostrar todas as informações de um pet específico (o id do pet é pego por meio da rota dinâmica), cada atributo do pet deve ter um botão ao lado para alterar o atributo respectivo. Deixe todas essas informações no lado esquerdo da tela (depois, terá uma seção de "vacinas tomadas" no meio e outra de "vacinas necessárias" na direita). Crie as actions necessárias para o funcionamento dessa parte da página

### 2º Prompt
Comando 4: Estou fazendo uma página de "detalhes de um pet", essa página vai mostrar todas as informações de um pet específico (o id do pet é pego por meio da rota dinâmica). Todas essas informações estão no lado esquerdo da tela. Quero que você faça uma seção de "vacinas tomadas" no meio e outra de "vacinas necessárias" na direita e Crie as actions necessárias para o funcionamento dessa parte da página. Estou usando Next.js (App Router) + Supabase  + arquivos JS + server actions.
### 3º Prompt
"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function deleteAnimalAction(*formData*) {
&#x20; const id = *formData*.get("id");

&#x20; if (!id) {
&#x20;   throw **new** *Error*("ID do animal não informado.");
&#x20; }

&#x20; const supabase = await createClient();

&#x20; const {
&#x20;   data: { user },
&#x20;   error: authError,
&#x20; } = await supabase.auth.getUser();

&#x20; if (authError || !user) {
&#x20;   redirect("/login");
&#x20; }

&#x20; const { error } = await supabase
&#x20;   .from("pets")
&#x20;   .delete()
&#x20;   .eq("id", id)
&#x20;   .eq("dono_id", user.id);

&#x20; if (error) {
&#x20;   throw **new** *Error*("Não foi possível excluir o animal.");
&#x20; }

&#x20; revalidatePath("/dashboard");
&#x20; redirect("/dashboard");
}

Runtime ErrorServersvgsvgsvg
Não foi possível excluir o animal.
svgapp/actions/animals.js (32:11) @ deleteAnimalActionsvg
&#x20; 30 |
&#x20; 31 |   if (error) {
**>** 32 |     throw new Error("Não foi possível excluir o animal.");
&#x20;    \|           **^**
&#x20; 33 |   }
&#x20; 34 |
&#x20; 35 |   revalidatePath("/dashboard");
Call Stack
