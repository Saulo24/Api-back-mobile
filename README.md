# Tasks API Backend

API REST para gerenciamento de tarefas, desenvolvida com Node.js, Express e SQLite.

## 🚀 Tecnologias

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **SQLite** (better-sqlite3) - Banco de dados
- **CORS** - Middleware para requisições cross-origin
- **UUID** - Geração de IDs únicos

## 📋 Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

## ⚙️ Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd backend
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor:
```bash
# Modo produção
npm start

# Modo desenvolvimento (com hot reload)
npm run dev
```

O servidor iniciará em `http://localhost:3000`

## 📡 Endpoints da API

### Base URL
```
http://localhost:3000/api
```

### Tarefas (Tasks)

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/tasks` | Lista todas as tarefas |
| GET | `/tasks/:id` | Busca uma tarefa por ID |
| POST | `/tasks` | Cria uma nova tarefa |
| PUT | `/tasks/:id` | Atualiza uma tarefa |
| DELETE | `/tasks/:id` | Deleta uma tarefa |

### Exemplos de Requisições

#### Criar tarefa
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Minha tarefa", "description": "Descrição da tarefa"}'
```

#### Listar tarefas
```bash
curl http://localhost:3000/api/tasks
```

#### Atualizar tarefa
```bash
curl -X PUT http://localhost:3000/api/tasks/<id> \
  -H "Content-Type: application/json" \
  -d '{"title": "Título atualizado", "completed": true}'
```

#### Deletar tarefa
```bash
curl -X DELETE http://localhost:3000/api/tasks/<id>
```

### Estrutura de uma Tarefa

```json
{
  "id": "uuid-gerado-automaticamente",
  "title": "Título da tarefa",
  "description": "Descrição opcional",
  "completed": false,
  "created_at": "2024-01-01T12:00:00.000Z",
  "updated_at": "2024-01-01T12:00:00.000Z"
}
```

## 📁 Estrutura do Projeto

```
backend/
├── src/
│   ├── controllers/
│   │   └── taskController.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── database.js
│   └── server.js
├── database.sqlite (criado automaticamente)
├── package.json
└── README.md
```

## 📄 Licença

MIT License

