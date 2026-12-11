# Brothers Café | 2026
_Status do Projeto: v2.1.0 - Projeto Demonstrativo & Portfólio_

> **Aviso:** O Brothers Coffee é um projeto demonstrativo fictício, desenvolvido para fins de portfólio e estudo. Produtos, preços, endereços, telefones e demais informações apresentados são meramente ilustrativos.

Interface moderna e responsiva desenvolvida para estudos e aprimoramento de habilidades técnicas em desenvolvimento web, com foco em design, usabilidade e integração full-stack. O projeto foi construído usando **React**, **TypeScript** e **Vite**, com back-end em **Supabase** e deploy na **Vercel**.

## Tecnologias Utilizadas

>![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
>
>![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
>
>![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
>
>![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
>
>![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
>
>![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
>
>![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)
>
>![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)

- **Lógica:** TypeScript / JavaScript, React Router DOM e Edge Functions (Supabase / Deno).
- **Design:** Estética Cafeteria responsiva (Desktop, Tablet e Mobile).

## 🚀 Funcionalidades

- **Páginas Públicas:** Início (`/`), Cardápio (`/cardapio`), Lojas (`/restaurantes`), Contato (`/contatos`), Sobre (`/sobre`) e Comprar (`/comprar`).
- **Componentização SPA:** Construído com React e TypeScript no ecossistema Vite.
- **Supabase (BaaS):** Autenticação de usuários, catálogo de produtos e registro de pedidos, banco PostgreSQL protegido com **Row Level Security (RLS)** e **Edge Functions** (`get-product` e `get-logs` com validação de administrador).
- **Painel Administrativo (`/admin/dashboard`):** Rota protegida para acompanhamento de métricas, pedidos e produtos.

### 👥 Colaboradores
- **Everton Barreto** (_@ViniciusAnonimus007_): Refatoração de lógica, líder de desenvolvimento. Implementou React, Vite, TypeScript e Supabase.
- **Eduardo Matheus** (_@EduardoMatheusDev_): Arquitetura inicial e desenvolvimento da base do sistema.

### 📈 Histórico de Versões Recentes
> `v1.0.0` - Versão inicial estática estável.
>
> `v2.0.0` - Refatoração para SPA com React, Vite, TypeScript e integração com Supabase.
>
> `v2.1.0` - Melhorias de segurança (RLS e Edge Function autenticada), página Sobre, substituição de contatos por dados fictícios e aviso de portfólio.
