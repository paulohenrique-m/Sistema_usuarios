# Sistema de Gerenciamento de Usuários

API REST em **TypeScript, Node.js e Express** com **PostgreSQL** para cadastro de usuários, com interface em **React + TypeScript** e cálculo de uma rota de visitas a partir das coordenadas de cada usuário.

> Projeto de estudo, feito para execução local. Não está pronto para produção (veja [Próximos passos](#próximos-passos)).

## Funcionalidades

- Cadastro, edição e listagem de usuários
- Exclusão lógica (o registro é desativado, não apagado)
- Filtro por nome, e-mail e telefone
- Rota de visitas com a heurística do **vizinho mais próximo**, saindo da empresa em `(0, 0)` e voltando a ela

## Stack

| Camada | Tecnologias |
|---|---|
| API | TypeScript, Node.js, Express, node-postgres (`pg`) |
| Banco de dados | PostgreSQL |
| Interface | TypeScript, React, Axios, React Modal |

## Estrutura

```
├── client/                 # interface React (TypeScript)
├── server/
│   ├── server.ts           # entrada da aplicação
│   └── app/
│       ├── types.ts        # tipos compartilhados da API
│       ├── routes/         # definição das rotas
│       ├── controllers/    # tratamento das requisições
│       └── models/         # acesso ao banco e cálculo de rota
└── bd/                     # referência das colunas da tabela
```

## Como executar

### Pré-requisitos

- Node.js 18 ou superior
- PostgreSQL rodando em `localhost:5432`

### 1. Clonar o repositório

```sh
git clone https://github.com/paulohenrique-m/Sistema_usuarios.git
cd Sistema_usuarios
```

### 2. Criar a tabela

```sql
CREATE TABLE tb_usuario (
    id           SERIAL PRIMARY KEY,
    nome         VARCHAR(150) NOT NULL,
    email        VARCHAR(150) NOT NULL,
    telefone     VARCHAR(30),
    coordenada_x INTEGER NOT NULL,
    coordenada_y INTEGER NOT NULL,
    ativo        BOOLEAN NOT NULL DEFAULT TRUE
);
```

### 3. Configurar a conexão

Copie `server/.env.example` para `server/.env` e preencha usuário, senha e banco.

### 4. Gerar a interface

```sh
cd client
npm install
npm run build
```

### 5. Iniciar o servidor

```sh
cd ../server
npm install
npm start
```

Durante o desenvolvimento, use `npm run dev` para reiniciar a cada alteração. `npm run typecheck` confere os tipos (em `server/` e em `client/`).

Acesse <http://localhost:5000>.

## API

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/usuarios?nome=&email=&telefone=` | Lista os usuários ativos, com filtros opcionais |
| `POST` | `/usuarios/add_usuario` | Cria um usuário |
| `POST` | `/usuarios/update_usuario` | Atualiza um usuário (exige `id`) |
| `POST` | `/usuarios/delete_usuario` | Desativa um usuário (exige `id`) |
| `GET` | `/usuarios/calcular_rota_otimizada` | Retorna a ordem de visita dos usuários |

Exemplo de corpo para criação:

```json
{
  "nome": "Maria Silva",
  "email": "maria@exemplo.com",
  "telefone": "31999990000",
  "coordenada_x": 3,
  "coordenada_y": 4
}
```

## Próximos passos

- Validação de entrada
- Rotas no padrão REST (`PUT`, `DELETE`) e códigos HTTP corretos
- Migrations, testes automatizados e Docker Compose
