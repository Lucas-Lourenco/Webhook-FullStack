# 🚀 Webhook Manager - Full Stack

Um sistema completo que simula o gerenciamento, monitoramento e persistência de webhooks em tempo real. Projeto demonstrando uma arquitetura Full Stack com frontend em React + Vite, backend em NestJS e validação com Zod, deploy em nuvem e documentação via Swagger.

## 🔗 Demo e documentação
- Frontend (Vercel): https://webhook-full-stack.vercel.app/
- Backend & Swagger: https://webhook-fullstack.onrender.com/api

## 🛠 Tecnologias
### **Frontend**
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB) ![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white) ![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white) ![Axios](https://img.shields.io/badge/axios-671ddf?style=for-the-badge&logo=axios&logoColor=white)

### **Backend**
![NestJS](https://img.shields.io/badge/nestjs-%23E0234E.svg?style=for-the-badge&logo=nestjs&logoColor=white) ![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white) ![Zod](https://img.shields.io/badge/zod-%233E67B1.svg?style=for-the-badge&logo=zod&logoColor=white) ![Swagger](https://img.shields.io/badge/-Swagger-%2385EA2D?style=for-the-badge&logo=swagger&logoColor=black)

### **Infraestrutura**
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white) ![Render](https://img.shields.io/badge/Render-%2346E3B7.svg?style=for-the-badge&logo=render&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB%20Atlas-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white)

## ✨ Funcionalidades
- Cadastro, listagem, edição e exclusão de webhooks (CRUD)
- Validação de entrada com Zod
- Persistência em MongoDB Atlas
- Documentação interativa via Swagger
- Interface responsiva e acessível

## 📋 Fluxo da Aplicação
Este projeto foi estruturado para demonstrar o ciclo completo de uma aplicação Full Stack integrada:

- Captura: O usuário interage com o frontend em React para gerenciar webhooks.

- Processamento: O backend em NestJS recebe as requisições, valida os esquemas com Zod e aplica as regras de negócio.

- Persistência: Os dados são armazenados de forma persistente no cluster do MongoDB Atlas.

- Transparência: Todo o contrato da API é exposto via Swagger, facilitando a integração e auditoria técnica.

## Arquitetura (visão rápida)
- Frontend: captura dados e consome API REST
- Backend: valida dados, persiste em MongoDB e expõe endpoints documentados.

## 🧠 Desafios Superados & Aprendizados
Durante o desenvolvimento, foram resolvidos obstáculos técnicos que enriqueceram a qualidade do projeto:

- Migração para Cloud: Configuração do deploy segregado (Vercel + Render) e ajuste de políticas de CORS para comunicação entre domínios.

- Segurança de Credenciais: Proteção de dados sensíveis e strings de conexão através de Variáveis de Ambiente, garantindo que segredos nunca sejam expostos no GitHub.

- Acessibilidade (UX): Refatoração de componentes de formulário para incluir atributos id e name, eliminando violações de preenchimento automático (Autofill) do navegador.

- Documentação Automatizada: Configuração do Swagger para refletir fielmente os modelos de dados (Schemas) utilizados no banco.

## Instalação e execução local

Pré-requisitos: `Node.js` (LTS) e acesso a um MongoDB (local ou Atlas).

1) Clonar repositório

```bash
git clone https://github.com/Lucas-Lourenco/Webhook-FullStack.git
cd Webhook-FullStack
```

2) Backend

```bash
cd backend
npm install
# criar .env com DATABASE_URL
npm run start:dev
```

3) Frontend

```bash
cd frontend
npm install
# criar .env com VITE_API_URL=http://localhost:3000 (ou onde seu backend rodar)
npm run dev
```

## Variáveis de ambiente
- Backend: `DATABASE_URL` (string de conexão MongoDB)
- Frontend: `VITE_API_URL` (URL pública/ local do backend)

## API / Documentação
Acesse a documentação interativa do backend via Swagger em `/api` na URL do servidor (ex.: https://webhook-fullstack.onrender.com/api).

## Contribuição
Contribuições são bem-vindas. Abra issues para bugs/feature requests ou envie PRs com melhorias.

---

## ℹ️ Nota sobre a Performance Inicial (Cold Start)
Como este é um projeto de portfólio, o Backend está hospedado no plano gratuito do Render. Isso significa que o servidor entra em modo de hibernação após inatividade.

⚠️ A primeira requisição pode levar cerca de 30 a 50 segundos para "acordar" o servidor. As requisições seguintes são instantâneas. Agradeço a compreensão!

🤝 Como contribuir
Faça um Fork do projeto

- Crie uma Branch para sua Feature (git checkout -b feature/IncrívelFeature)

- Faça o Commit (git commit -m 'Add some IncrívelFeature')

- Faça o Push (git push origin feature/IncrívelFeature)

- Abra um Pull Request


📝 Licença
Distribuído sob a licença MIT.

<p align="center"> Desenvolvido com 💙 por <strong>Lucas Lourenço</strong>


<p align="center">
  <a href="https://www.linkedin.com/in/lucas-louren%C3%A7o-a88254302/">
    <img src="https://img.shields.io/badge/linkedin-%230077B5.svg?style=for-the-badge&logo=linkedin&logoColor=white" /> 
  </a> 
  <a href="https://github.com/Lucas-Lourenco">
    <img src="https://img.shields.io/badge/github-%23121011.svg?style=for-the-badge&logo=github&logoColor=white" />
  </a>
</p>
