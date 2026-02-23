# React Stock Manager 📦

Aplicação web para gerenciamento de estoque de produtos, desenvolvida com **React** e **Vite**. Permite visualizar o inventário, cadastrar novos itens, atualizar quantidades e excluir produtos, além de exibir um painel de indicadores com alertas de estoque baixo.

A aplicação foi desenvolvida para o curso de Fullstack Javascript da plataforma OneBitCode, como projeto final do módulo de React.

---

## 🖥️ Demonstração

A aplicação conta com duas telas principais:

- **Dashboard (Início):** Exibe estatísticas gerais como diversidade de produtos, inventário total, produtos recentes e produtos acabando. Também lista os itens com estoque crítico em uma tabela de alerta.
- **Itens em estoque (Produtos):** Lista completa dos produtos cadastrados com ID, nome, quantidade em estoque e categoria. Permite criar novos itens, visualizar detalhes, atualizar ou excluir cada produto.

---

## 🚀 Tecnologias utilizadas

- [React](https://react.dev/) — biblioteca para construção de interfaces
- [Vite](https://vitejs.dev/) — bundler e servidor de desenvolvimento
- [React Router](https://reactrouter.com/) — roteamento com loaders e páginas declarativas
- JavaScript (ES6+)

---

## 📁 Estrutura do projeto

```
src/
├── components/
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── RecentProductsTable.jsx
│   └── RunningOutProductsTable.jsx
├── loaders/
│   └── product.js
├── pages/
│   ├── Dashboard.jsx
│   ├── ProductInfo.jsx
│   ├── RootLayout.jsx
│   ├── SaveProduct.jsx
│   ├── StockItems.jsx
│   └── UpdateItem.jsx
├── services/
│   └── ProductsManagement.jsx
├── utils/
│   ├── format.js
│   └── storage.js
├── App.jsx
├── main.jsx
└── router.jsx
```

---

## ⚙️ Como executar localmente

**Pré-requisitos:** Node.js instalado.

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/react-stock-manager.git

# Acesse a pasta do projeto
cd react-stock-manager

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`.

---

## ✨ Funcionalidades

- Visualização de painel com métricas do inventário
- Listagem de todos os produtos em estoque
- Cadastro de novos produtos
- Atualização de quantidade/informações de um item
- Exclusão de produtos
- Alerta visual de produtos com estoque acabando

