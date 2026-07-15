# Sistema de Gerenciamento de Produtos

Projeto desenvolvido para a prática de Desenvolvimento Web utilizando React no frontend, Node.js com Express no backend e MongoDB para armazenamento dos dados.

A aplicação permite cadastrar, listar, editar e excluir produtos através de uma API REST.

## Tecnologias

### Frontend
- React
- Vite
- Axios

### Backend
- Node.js
- Express
- Mongoose
- Cors

### Banco de dados
- MongoDB

---

## Funcionalidades

- Cadastro de produtos
- Listagem de produtos
- Edição de produtos
- Exclusão de produtos
- Validação dos campos obrigatórios
- Integração entre frontend e backend

---

## Estrutura do projeto

```
Ava5e6
│
├── backend
│   ├── src
│   │   ├── controllers
│   │   ├── database
│   │   ├── models
│   │   ├── repositories
│   │   ├── routes
│   │   ├── services
│   │   └── server.js
│   └── package.json
│
└── frontend
    ├── src
    │   ├── components
    │   ├── Pages
    │   ├── services
    │   └── App.jsx
    └── package.json
```

---

## Como executar

### Backend

Entre na pasta:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

Crie um arquivo `.env` com a conexão do MongoDB:

```env
MONGO_URI=mongodb://127.0.0.1:27017/produtos
```

Inicie o servidor:

```bash
npm run start:dev
```

---

### Frontend

Entre na pasta do frontend:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Execute:

```bash
npm run dev
```

---

## Rotas da API

### Buscar produtos

```
GET /api/produtos
```

### Cadastrar produto

```
POST /api/produtos
```

Exemplo:

```json
{
  "name": "Notebook",
  "price": 3500,
  "category": "Informática"
}
```

### Editar produto

```
PUT /api/produtos/:id
```

### Excluir produto

```
DELETE /api/produtos/:id
```

---

## Organização do backend

O backend foi separado em camadas para facilitar a manutenção do código.

- **Routes:** definição das rotas da API.
- **Controllers:** recebem as requisições e retornam as respostas.
- **Services:** concentram as validações e regras de negócio.
- **Repositories:** realizam o acesso ao banco de dados.
- **Models:** definem a estrutura dos documentos do MongoDB.

---

## Observações

Para executar o projeto é necessário ter o MongoDB em funcionamento (localmente ou pelo MongoDB Atlas) e configurar corretamente a variável `MONGO_URI` no arquivo `.env`.

---

## Autor

Marcos Lopes

GitHub: https://github.com/Cartografool
