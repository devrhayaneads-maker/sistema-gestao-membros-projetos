# Proton — Gestão de Membros e Projetos

Aplicação interna da Proton para organizar os membros da equipe e os projetos pelos quais cada um é responsável.

Projeto Integrador Final da trilha de capacitação.

**Acesse a aplicação publicada:** https://proton-gestao.vercel.app

## Sumário

- [Objetivo](#objetivo)
- [Descrição da solução](#descrição-da-solução)
- [Principais funcionalidades](#principais-funcionalidades)
- [Identidade visual](#identidade-visual)
- [Tecnologias utilizadas](#tecnologias-utilizadas)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Banco de dados](#banco-de-dados)
- [Instalação e execução](#instalação-e-execução)
- [Configurações](#configurações)
- [API](#api)
- [Validações e tratamento de erros](#validações-e-tratamento-de-erros)
- [Segurança](#segurança)
- [Decisões técnicas](#decisões-técnicas)
- [Deploy](#deploy)

## Objetivo

Centralizar as informações sobre membros e projetos da Proton, permitindo cadastrar, consultar, alterar e excluir esses dados e saber, a qualquer momento, quem é o responsável por cada projeto.

## Descrição da solução

O sistema é dividido em três partes, cada uma com uma responsabilidade:

```
Navegador                     Servidor                        Banco de dados
┌──────────────────┐  HTTP   ┌──────────────────────┐  SQL   ┌──────────────┐
│ Frontend         │ ──────▶ │ API REST             │ ─────▶ │ MySQL        │
│ Next.js + React  │ ◀────── │ Node.js + Express    │ ◀───── │ membros      │
│ localhost:3000   │  JSON   │ localhost:3333/api   │        │ projetos     │
└──────────────────┘         └──────────────────────┘        └──────────────┘
```

- **Frontend**: interface web. Exibe as telas, valida os formulários e consome a API com `fetch`.
- **Backend**: API REST. Recebe as requisições, valida os dados, aplica as regras de negócio e acessa o banco.
- **Banco de dados**: MySQL, com as tabelas `membros` e `projetos` ligadas por chave estrangeira.

## Principais funcionalidades

**Membros**

- Listagem com busca por nome, e-mail ou cargo e filtro por status.
- Cadastro, edição e exclusão.
- Página de detalhes com os projetos sob responsabilidade do membro.

**Projetos**

- Listagem com busca por nome, descrição ou responsável e filtro por status.
- Cadastro, edição e exclusão, com escolha do membro responsável.
- Página de detalhes com os dados do responsável.

**Relacionamento**

- Página inicial com o quadro "Quem é responsável por quê": cada membro ao lado dos seus projetos.
- A partir de um projeto é possível abrir o responsável; a partir de um membro, os seus projetos.

**Feedback ao usuário**

- Indicador de carregamento durante as consultas.
- Mensagens de erro nos campos dos formulários e avisos para erros da API.
- Aviso de sucesso após cadastrar, alterar ou excluir.
- Confirmação antes de excluir.
- Telas específicas para listas vazias, buscas sem resultado e registros inexistentes.
- Layout responsivo: em telas pequenas o menu vai para o topo e as tabelas viram blocos.

## Identidade visual

A interface segue o Manual de Identidade Visual da Proton.

| Elemento                 | Aplicação na interface                                             |
| ------------------------ | ------------------------------------------------------------------ |
| Roxo Primário `#6A0DAD`  | Botões principais, etiqueta "Em andamento", foco e links           |
| Roxo Escuro `#3C096C`    | Menu de navegação (em degradê com o roxo primário) e títulos       |
| Roxo Claro `#C77DFF`     | Destaques sobre o fundo roxo, como o item ativo do menu            |
| Rosa Accent `#B464D3`    | Ponta do degradê do painel inicial e nós das trilhas de circuito   |
| Tipografia Poppins       | Bold nos títulos, SemiBold nos subtítulos e Regular nos textos     |
| Logotipo                 | Símbolo do átomo com o nome, sempre sobre uma superfície clara     |

As cores são definidas uma única vez, como variáveis CSS, em [`frontend/src/app/globals.css`](frontend/src/app/globals.css). Verde e vermelho aparecem apenas para indicar situação (sucesso, erro, concluído, cancelado).

## Tecnologias utilizadas

| Camada   | Tecnologias                                                        |
| -------- | ------------------------------------------------------------------ |
| Frontend | Next.js 16 (App Router), React 19, JavaScript, CSS Modules         |
| Backend  | Node.js, Express 5, mysql2, zod (validação), helmet, cors, dotenv  |
| Banco    | MySQL 8                                                            |
| Outros   | Git e GitHub, ESLint, Docker Compose (opcional, para o MySQL)      |
| Deploy   | Vercel (frontend e API) e filess.io (MySQL)                        |

## Estrutura do projeto

```
.
├── backend/
│   ├── database/
│   │   ├── schema.sql            # criação das tabelas e do relacionamento
│   │   └── seed.sql              # dados iniciais
│   ├── docs/API.md               # documentação dos endpoints
│   ├── scripts/banco.js          # executa os arquivos .sql (npm run db:setup / db:seed)
│   └── src/
│       ├── server.js             # inicia o servidor
│       ├── app.js                # configura o Express (CORS, JSON, rotas, erros)
│       ├── config/               # variáveis de ambiente e conexão com o MySQL
│       ├── routes/               # endereços da API e validação aplicada a cada um
│       ├── controllers/          # recebem a requisição e montam a resposta HTTP
│       ├── services/             # regras de negócio
│       ├── repositories/         # consultas SQL
│       ├── validators/           # esquemas de validação dos dados recebidos
│       ├── middlewares/          # validação das requisições e tratamento de erros
│       └── errors/               # classe de erro da aplicação
├── frontend/
│   └── src/
│       ├── app/                  # páginas (rotas do Next.js)
│       │   ├── page.js           # início: quadro de responsáveis
│       │   ├── membros/          # lista, novo, [id] (detalhes) e [id]/editar
│       │   └── projetos/         # lista, novo, [id] (detalhes) e [id]/editar
│       ├── assets/               # logotipo
│       ├── components/
│       │   ├── ui/               # componentes reutilizáveis (botão, campo, tabela, avisos...)
│       │   ├── layout/           # menu de navegação e logo
│       │   ├── membros/          # formulário e lista de membros
│       │   ├── projetos/         # formulário e lista de projetos
│       │   └── inicio/           # quadro de responsáveis
│       ├── hooks/                # useConsulta, useLista e useFormulario
│       ├── services/             # chamadas à API
│       └── lib/                  # constantes, formatadores e validações dos formulários
├── docker-compose.yml            # MySQL em Docker (opcional)
└── README.md
```

### Caminho de uma requisição no backend

```
Requisição ─▶ routes ─▶ middleware validar ─▶ controller ─▶ service ─▶ repository ─▶ MySQL
                              │                                │
                              └── dados inválidos (400)        └── regra de negócio violada (409)
```

## Banco de dados

```mermaid
erDiagram
    MEMBROS ||--o{ PROJETOS : "é responsável por"

    MEMBROS {
        int id PK
        varchar nome
        varchar email UK
        varchar cargo
        enum status "ativo | inativo"
        timestamp criado_em
        timestamp atualizado_em
    }

    PROJETOS {
        int id PK
        varchar nome
        text descricao
        enum status "planejado | em_andamento | concluido | cancelado"
        date data_inicio
        date data_termino "opcional"
        int responsavel_id FK
        timestamp criado_em
        timestamp atualizado_em
    }
```

- **Relacionamento 1:N**: um membro pode ser responsável por vários projetos; cada projeto tem exatamente um responsável.
- `projetos.responsavel_id` é **chave estrangeira** para `membros.id` e é `NOT NULL`, então não existe projeto sem responsável.
- `ON DELETE RESTRICT`: o banco impede a exclusão de um membro que ainda é responsável por projetos.
- `membros.email` tem índice único.
- Uma restrição `CHECK` garante que a data de término não seja anterior à data de início.

Os scripts estão em [`backend/database`](backend/database): [`schema.sql`](backend/database/schema.sql) cria as tabelas e [`seed.sql`](backend/database/seed.sql) insere os dados iniciais.

## Instalação e execução

### Pré-requisitos

- [Node.js](https://nodejs.org) 20 ou superior
- MySQL 8 instalado **ou** [Docker](https://www.docker.com) para subir o banco pelo `docker-compose.yml`

### 1. Clonar o repositório

```bash
git clone <url-do-repositorio>
cd <pasta-do-repositorio>
```

### 2. Preparar o banco de dados

Escolha uma das opções:

**Opção A — MySQL instalado na máquina**

Basta ter o servidor em execução. O usuário e a senha são informados no arquivo `.env` do backend (passo 3).

**Opção B — MySQL com Docker**

```bash
docker compose up -d
```

O banco fica disponível na porta `3308`, com usuário `root` e senha `proton`.

### 3. Backend

```bash
cd backend
npm install
cp .env.example .env      # no Windows (cmd): copy .env.example .env
```

Edite o arquivo `.env` com os dados de acesso ao MySQL (veja [Configurações](#configurações)) e execute:

```bash
npm run db:seed           # cria o banco, as tabelas e insere os dados iniciais
npm run dev               # inicia a API em http://localhost:3333/api
```

Para criar as tabelas sem os dados iniciais, use `npm run db:setup` no lugar de `npm run db:seed`.

> Os scripts SQL também podem ser executados manualmente (por exemplo, no MySQL Workbench): crie o banco com `CREATE DATABASE proton_gestao;`, selecione-o com `USE proton_gestao;` e execute `schema.sql` e depois `seed.sql`.

### 4. Frontend

Em outro terminal:

```bash
cd frontend
npm install
cp .env.example .env.local   # no Windows (cmd): copy .env.example .env.local
npm run dev                  # inicia a aplicação em http://localhost:3000
```

Acesse **http://localhost:3000**.

### Scripts disponíveis

| Pasta      | Comando            | O que faz                                                  |
| ---------- | ------------------ | ---------------------------------------------------------- |
| `backend`  | `npm run dev`      | Inicia a API e reinicia a cada alteração no código         |
| `backend`  | `npm start`        | Inicia a API (produção)                                    |
| `backend`  | `npm run db:setup` | Cria o banco e as tabelas                                  |
| `backend`  | `npm run db:seed`  | Cria o banco e as tabelas e insere os dados iniciais       |
| `frontend` | `npm run dev`      | Inicia o frontend em modo de desenvolvimento               |
| `frontend` | `npm run build`    | Gera a versão de produção                                  |
| `frontend` | `npm start`        | Executa a versão de produção                               |
| `frontend` | `npm run lint`     | Verifica o código com o ESLint                             |

## Configurações

### Backend (`backend/.env`)

| Variável      | Descrição                                                      | Padrão                  |
| ------------- | -------------------------------------------------------------- | ----------------------- |
| `PORT`        | Porta da API                                                   | `3333`                  |
| `CORS_ORIGIN` | Endereços do frontend autorizados (separados por vírgula)      | `http://localhost:3000` |
| `DB_HOST`     | Endereço do MySQL                                              | `localhost`             |
| `DB_PORT`     | Porta do MySQL (`3308` se estiver usando o Docker)             | `3306`                  |
| `DB_USER`     | Usuário do MySQL                                               | `root`                  |
| `DB_PASSWORD` | Senha do MySQL (`proton` se estiver usando o Docker)           | vazio                   |
| `DB_NAME`     | Nome do banco de dados                                         | `proton_gestao`         |
| `DB_SSL`      | `true` quando o provedor do banco exige conexão segura         | `false`                 |
| `DB_POOL`     | `false` faz cada consulta abrir e fechar a própria conexão     | `true`                  |

### Frontend (`frontend/.env.local`)

| Variável              | Descrição       | Padrão                      |
| --------------------- | --------------- | --------------------------- |
| `NEXT_PUBLIC_API_URL` | Endereço da API | `http://localhost:3333/api` |

## API

A documentação completa, com exemplos de requisição e resposta, está em [`backend/docs/API.md`](backend/docs/API.md).

| Método | Rota                        | Descrição                                   |
| ------ | --------------------------- | ------------------------------------------- |
| GET    | `/api/membros`              | Lista os membros (`?status=` e `?busca=`)   |
| GET    | `/api/membros/:id`          | Detalhes de um membro                       |
| GET    | `/api/membros/:id/projetos` | Projetos sob responsabilidade do membro     |
| POST   | `/api/membros`              | Cadastra um membro                          |
| PUT    | `/api/membros/:id`          | Altera um membro                            |
| DELETE | `/api/membros/:id`          | Exclui um membro                            |
| GET    | `/api/projetos`             | Lista os projetos (`?status=` e `?busca=`)  |
| GET    | `/api/projetos/:id`         | Detalhes de um projeto, com o responsável   |
| POST   | `/api/projetos`             | Cadastra um projeto                         |
| PUT    | `/api/projetos/:id`         | Altera um projeto                           |
| DELETE | `/api/projetos/:id`         | Exclui um projeto                           |
| GET    | `/api/health`               | Verifica a API e a conexão com o banco      |

## Validações e tratamento de erros

### Regras de negócio

1. Todo projeto tem um membro responsável, que precisa existir.
2. Projetos planejados ou em andamento precisam de um responsável **ativo**.
3. Um membro não pode ser inativado enquanto for responsável por projetos planejados ou em andamento.
4. Um membro não pode ser excluído enquanto for responsável por algum projeto.
5. Dois membros não podem ter o mesmo e-mail.
6. A data de término não pode ser anterior à data de início.
7. Projetos concluídos precisam ter data de término.
8. Um projeto em andamento não pode ter data de início no futuro.
9. A data de término de um projeto concluído não pode estar no futuro.

### Onde cada validação acontece

| Camada         | O que valida                                                       | Para quê                                          |
| -------------- | ------------------------------------------------------------------ | ------------------------------------------------- |
| Frontend       | Campos obrigatórios, formatos e datas, antes de enviar             | Resposta imediata para quem está preenchendo      |
| API (zod)      | Tipos, tamanhos, formatos e datas de tudo o que chega              | Garantir os dados, mesmo sem passar pelo frontend |
| API (services) | Regras que dependem do banco (e-mail duplicado, responsável ativo) | Manter os dados consistentes                      |
| Banco          | Chave estrangeira, índice único, `NOT NULL` e `CHECK`              | Última barreira de integridade                    |

### Respostas de erro

A API sempre responde erros no mesmo formato, com o código HTTP adequado:

| Status | Situação                                                              |
| ------ | --------------------------------------------------------------------- |
| 400    | Dados inválidos (campo obrigatório, valor inválido, JSON malformado)  |
| 404    | Registro ou rota inexistente                                          |
| 409    | Dados válidos, mas em conflito com uma regra de negócio               |
| 413    | Corpo da requisição maior que o limite de 20 KB                       |
| 500    | Erro inesperado no servidor                                           |
| 503    | Banco de dados indisponível                                           |

```json
{
  "erro": {
    "codigo": "CONFLITO",
    "mensagem": "Já existe um membro cadastrado com este e-mail.",
    "campos": { "email": "Este e-mail já está em uso." }
  }
}
```

No frontend, as mensagens de `campos` aparecem ao lado dos campos do formulário e a `mensagem` aparece em um aviso. Se a API estiver fora do ar, a tela informa a falha de comunicação e oferece o botão "Tentar novamente".

## Segurança

| Medida                         | Como foi aplicada                                                                                                   |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| Dados sensíveis só no servidor | Usuário e senha do banco ficam em variáveis de ambiente da API. O frontend conhece apenas o endereço público da API (`NEXT_PUBLIC_API_URL`); nenhum segredo vai para o navegador nem para o repositório. |
| Injeção de SQL                 | Todas as consultas usam parâmetros; nenhum valor digitado é concatenado ao SQL.                                      |
| Entrada validada               | Corpo, parâmetros e filtros passam pelo zod; campos desconhecidos são descartados e o corpo é limitado a 20 KB.      |
| Conteúdo exibido               | O React escapa os textos: HTML ou script digitado em um campo aparece como texto e não é executado.                  |
| Cabeçalhos de segurança        | API com `helmet`; frontend com Content-Security-Policy, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` e `Permissions-Policy`. |
| CORS                           | A API só aceita chamadas de navegador vindas do endereço do frontend.                                                |
| Tráfego criptografado          | HTTPS no site e na API, e conexão TLS entre a API e o banco em produção (`DB_SSL=true`).                             |
| Erros                          | O cliente recebe mensagens genéricas; detalhes técnicos ficam apenas no log do servidor.                             |

### Limitações conhecidas

O enunciado deixa autenticação e permissões fora do escopo. Por isso, qualquer pessoa com o endereço consegue consultar e alterar os dados publicados, e eles são apenas fictícios. Em um sistema real seriam necessários login, controle de acesso e limite de requisições por usuário.

A senha que aparece no `docker-compose.yml` vale somente para o banco local de desenvolvimento, que só aceita conexões do próprio computador.

## Decisões técnicas

- **Relacionamento 1:N com chave estrangeira obrigatória.** O enunciado pede que cada projeto tenha um responsável e que um membro possa ter vários projetos. Uma coluna `responsavel_id NOT NULL` em `projetos` atende a isso de forma simples e deixa o próprio banco garantir a regra.
- **Backend em camadas.** Rotas, controllers, services, repositories e validators ficam em pastas separadas. Cada arquivo tem uma única responsabilidade: o controller não conhece SQL e o repository não conhece HTTP.
- **Validação com zod em um middleware.** Os esquemas descrevem os dados aceitos e o middleware `validar` os aplica antes do controller, que só recebe dados já conferidos e convertidos.
- **Tratamento de erros centralizado.** As camadas lançam `ErroApp` e um único middleware transforma qualquer erro (inclusive os do MySQL) em uma resposta JSON padronizada.
- **Consultas com parâmetros.** Todo valor vindo do usuário vai para o SQL como parâmetro (`:nome`), nunca concatenado, o que evita injeção de SQL.
- **Conexão com o banco adaptada ao ambiente.** Localmente a API usa um pool de conexões; na hospedagem, cada consulta abre e fecha a própria conexão, por causa do limite do banco gratuito (detalhes na seção [Deploy](#deploy)).
- **Datas como texto `AAAA-MM-DD`.** As datas dos projetos não têm horário; trafegar como texto evita erros de fuso horário e permite comparar datas diretamente.
- **Hooks próprios no frontend.** `useConsulta` cuida de carregamento, erro e dados de qualquer busca; `useLista` acrescenta os filtros das listagens; `useFormulario` cuida de valores, erros e envio. Assim as páginas não repetem essa lógica.
- **Componentes reutilizáveis.** Botão, campo, tabela, etiqueta de status, avisos e diálogo de confirmação são usados tanto nas telas de membros quanto nas de projetos. Os formulários de cadastro e edição são o mesmo componente.
- **Filtros feitos pela API.** A busca e o status são enviados como parâmetros na URL e aplicados na consulta SQL, em vez de filtrar a lista no navegador.
- **CSS Modules com variáveis CSS.** Cores, espaçamentos e fontes são definidos uma única vez em `globals.css`; cada componente tem o seu arquivo de estilos, sem conflito de nomes de classes.

## Deploy

A aplicação está publicada e pode ser acessada em:

- **Aplicação:** https://proton-gestao.vercel.app
- **API:** https://proton-gestao-api.vercel.app/api

| Parte    | Onde está hospedada                       | Configuração                                                             |
| -------- | ----------------------------------------- | ------------------------------------------------------------------------ |
| Frontend | [Vercel](https://vercel.com)              | Pasta `frontend`; `NEXT_PUBLIC_API_URL` com o endereço da API            |
| API      | [Vercel](https://vercel.com), com Express | Pasta `backend`; `CORS_ORIGIN` com o endereço do frontend, `DB_*` e `DB_POOL=false` |
| Banco    | MySQL 8 no [filess.io](https://filess.io) | Tabelas e dados iniciais criados com `npm run db:seed`                   |

As variáveis de ambiente ficam cadastradas no painel de cada serviço, nunca no repositório.

### Por que `DB_POOL=false` em produção

A Vercel executa a API em instâncias criadas sob demanda, e o plano gratuito do banco aceita apenas 5 conexões simultâneas. Com um pool, cada instância manteria uma conexão aberta mesmo sem uso, e o limite seria atingido rapidamente. Com o pool desativado, cada consulta abre a própria conexão e a fecha ao terminar; se o banco estiver momentaneamente no limite, a API aguarda e tenta de novo. No ambiente local o pool continua ativo.

### Publicar em outro ambiente

1. Crie um banco MySQL e preencha o `backend/.env` com os dados de acesso do provedor.
2. Execute `npm run db:seed` na pasta `backend` para criar as tabelas e os dados iniciais.
3. Publique a pasta `backend` como aplicação Node.js (comando `npm start`), com as variáveis `DB_*`, `DB_POOL` e `CORS_ORIGIN`.
4. Publique a pasta `frontend` (`npm run build` e `npm start`), com `NEXT_PUBLIC_API_URL` apontando para a API publicada.
