# Dona Helena - E-commerce de Luxo

E-commerce de luxo para bordados de Cama e Mesa, desenvolvido com Next.js 15, Supabase e TailwindCSS.

## 🚀 Tecnologias

-   **Next.js 15 (App Router)**
-   **TailwindCSS** (Estilo Luxury)
-   **Supabase** (Auth, Database, Storage)
-   **Chart.js** (Dashboards)
-   **PWA** (Instalável)

## 🛠️ Configuração

### 1. Pré-requisitos

Certifique-se de ter o Node.js instalado.

```bash
npm install
```

### 2. Configurar Variáveis de Ambiente

Renomeie ou crie o arquivo `.env.local` na raiz do projeto:

```env
NEXT_PUBLIC_SUPABASE_URL=Sua URL do Supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=Sua Chave Anon do Supabase
```

### 3. Configurar Banco de Dados (Supabase)

1.  Crie um novo projeto no [Supabase](https://supabase.com).
2.  Vá até o **SQL Editor**.
3.  Copie o conteúdo do arquivo `schema.sql` deste projeto.
4.  Execute o script para criar as tabelas e políticas de segurança (RLS).

### 4. Rodar o Projeto

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## 📱 Funcionalidades

-   **Loja**: Catálogo de produtos, detalhes com personalização (Monograma e Cor da Linha).
-   **Carrinho**: Fluxo simplificado de compra direta.
-   **Usuário**: Login, Registro, Perfil e Histórico de Pedidos.
-   **Admin**: Dashboard com KPIs, Gráficos de Vendas e Gestão de Pedidos (Status).

## 📦 Deploy (Vercel)

O projeto está pronto para ser implantado na Vercel.

1.  Faça o push do código para o GitHub.
2.  No painel da Vercel, importe o projeto.
3.  Nas configurações de **Environment Variables**, adicione as mesmas variáveis do `.env.local`.
4.  Clique em **Deploy**.

## 🎨 Design System

-   **Cores Principais**: Dourado (`#C5A059`) e Off-white (`#F5F5F0`).
-   **Tipografia**: Inter (Sans) e Serif para títulos.
-   **Componentes**: UI Kit reutilizável em `components/ui`.

## 📄 Licença

Este projeto é para fins demonstrativos.
