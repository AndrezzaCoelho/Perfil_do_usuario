# Perfil de Usuário · Desafio Sync360

Aplicação full stack de gestão de perfil de usuário, desenvolvida para o desafio técnico da Sync360: edição de dados pessoais, foto de perfil, endereço com preenchimento automático via ViaCEP e biografia.

**Demo online:** https://andrezzacoelho.github.io/Perfil_do_usuario/

## Como funciona: online x local

- **Versão online (demo):** o frontend publicado no GitHub Pages salva o perfil no navegador (LocalStorage), então qualquer visitante consegue testar edição e salvamento sem servidor.
- **Versão local (full stack):** o repositório inclui o backend em Node.js + Express com MySQL, com API REST (`GET /usuario` e `POST /usuario`), upload de foto e variáveis de ambiente via `.env` (veja `backend/.env.example`).

## Funcionalidades

- Exibição e edição de nome, data de nascimento (com cálculo de idade), endereço e biografia
- Upload e exibição de foto de perfil
- Preenchimento automático de rua, bairro, cidade e estado via API ViaCEP
- Interface responsiva, em português

## Tecnologias

- **Frontend:** React, Vite, JavaScript, CSS
- **Backend:** Node.js, Express, MySQL (mysql2), Multer, CORS, dotenv
- **Deploy:** GitHub Pages com GitHub Actions

## Como rodar localmente

```bash
git clone https://github.com/AndrezzaCoelho/Perfil_do_usuario.git
cd Perfil_do_usuario

# Frontend
cd frontend
npm install
npm run dev

# Backend (em outro terminal, com MySQL rodando e .env configurado)
cd ../backend
npm install
npm start
```

## Estrutura

```
Perfil_do_usuario/
├── backend/
│   ├── server.js
│   └── .env.example
├── frontend/
│   └── src/
├── .github/workflows/
└── .gitignore
```

## Contato

Andrezza Coelho · [LinkedIn](https://www.linkedin.com/in/andrezza-coelho) · [Portfólio](https://andrezzacoelho.github.io/portfolio_2/)
