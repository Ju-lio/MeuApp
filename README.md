# 🎯 MeuApp - Dashboard Pessoal

> Um aplicativo PWA mobile-first para organizar sua vida: tarefas, inspirações, pensamentos e finanças pessoais.

**✅ Fase 1 MVP - COMPLETA E PRONTA PARA USO!**

[![Next.js](https://img.shields.io/badge/Next.js-14.1-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Primer](https://img.shields.io/badge/Primer-React-green?style=flat-square)](https://primer.style/react)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-green?style=flat-square&logo=supabase)](https://supabase.com)

---

## 🚀 Quick Start

```powershell
# 1. Instalar dependências
npm install

# 2. Configurar ambiente
copy .env.local.example .env.local
# (Edite .env.local com suas credenciais do Supabase)

# 3. Rodar
npm run dev
```

**📖 Guia Completo:** Veja [INSTALLATION.md](INSTALLATION.md) para instruções detalhadas.

---

## 🚀 Tecnologias

- **Frontend**: Next.js 14 (App Router) com TypeScript
- **UI/UX**: Primer React (GitHub Design System) + Octicons
- **Backend**: Supabase (PostgreSQL + Auth)
- **Estado**: TanStack Query (React Query)
- **Formulários**: React Hook Form + Zod
- **Estilo**: Styled Components + Primer CSS
- **Deploy**: Vercel

## 📋 Pré-requisitos

- Node.js 18+
- npm ou yarn
- Conta no Supabase (gratuita)
- Conta no Vercel (gratuita)

## 🛠️ Setup Local

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar Supabase

1. Crie uma conta em [supabase.com](https://supabase.com)
2. Crie um novo projeto
3. No SQL Editor, execute o script `scripts/init.sql`
4. Copie as credenciais do projeto (Settings > API)

### 3. Configurar variáveis de ambiente

Copie o arquivo `.env.local.example` para `.env.local`:

```bash
cp .env.local.example .env.local
```

Edite `.env.local` com suas credenciais do Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon-publica
SUPABASE_SERVICE_ROLE_KEY=sua-chave-service-role-secreta
```

### 4. Executar em desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## 📱 PWA - Adicionar à Tela Inicial (iPhone)

### Como instalar no iPhone:

1. Abra o app no Safari
2. Toque no ícone de compartilhar (quadrado com seta para cima)
3. Role para baixo e toque em "Adicionar à Tela de Início"
4. Toque em "Adicionar"

O app agora funciona como um aplicativo nativo!

### Limitações no iOS:

- Push notifications nativas não são totalmente suportadas em todas as versões
- Service worker tem algumas limitações
- A sessão pode expirar se o app ficar muito tempo sem uso

## 🗄️ Estrutura do Banco de Dados

### Tabelas principais:

- **profiles**: Dados do usuário
- **modules_definitions**: Módulos disponíveis globalmente
- **user_modules**: Preferências de módulos por usuário
- **items**: Itens genéricos (tarefas, inspirações, pensamentos)
- **categories**: Categorias públicas para transações
- **transactions**: Lançamentos financeiros

### Segurança (RLS):

Todas as tabelas têm Row Level Security (RLS) habilitado:

- Usuários só acessam seus próprios dados
- Categorias são públicas (somente leitura)
- Trigger automático cria perfil e módulos default no signup

## 🚀 Deploy no Vercel

### 1. Conectar repositório

1. Faça push do código para GitHub
2. Acesse [vercel.com](https://vercel.com)
3. Importe o repositório
4. Configure as variáveis de ambiente

### 2. Variáveis de ambiente no Vercel

Adicione as mesmas variáveis do `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
```

### 3. Deploy

O Vercel faz deploy automaticamente a cada push na branch main.

## 📝 Como usar

### 1. Autenticação (Magic Link)

- Digite seu email na tela de login
- Clique em "Enviar link mágico"
- Verifique seu email e clique no link
- Você será redirecionado para o dashboard

### 2. Dashboard

- **Seletor de data**: Escolha uma data para filtrar os itens
- **Módulos**: Visualize tarefas, inspirações e pensamentos
- **Adicionar item**: Clique no botão + em cada módulo
- **Editar/Excluir**: Hover sobre um item para ver as ações

### 3. Financeiro

- **Novo lançamento**: Clique no + no módulo Financeiro
- **Preencha**: Título, categoria, valor, tipo (receita/despesa), data
- **Visualize o resumo**: Total de receitas, despesas e saldo do mês

### 4. Personalizar módulos

- Acesse "Configurações" no menu lateral
- Marque/desmarque módulos para mostrar/ocultar
- Arraste para reordenar (futuro)

### 5. Categorias

Categorias são globais e pré-definidas. Para adicionar novas:

1. Acesse o Supabase Dashboard
2. Vá para Table Editor > categories
3. Insira nova linha com `code` e `description`

Ou use SQL:

```sql
INSERT INTO categories (code, description) VALUES
  ('NEW_CAT', 'Nova Categoria');
```

## 🎨 Design System (Primer)

Este projeto usa **exclusivamente** componentes do GitHub:

- ✅ Primer React Components
- ✅ Octicons (ícones)
- ✅ Primer Design Tokens (cores, espaçamento)
- ❌ Não usa: Tailwind UI, Material UI, Chakra, etc.

## 🧪 Desenvolvimento

### Comandos úteis:

```bash
# Desenvolvimento
npm run dev

# Build de produção
npm run build

# Iniciar servidor de produção
npm start

# Lint
npm run lint

# Type check
npm run type-check
```

## 📦 Estrutura de arquivos

```
meuApp/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Layout raiz
│   ├── page.tsx           # Home (redirect)
│   ├── login/             # Página de login
│   ├── auth/callback/     # Callback auth
│   └── dashboard/         # Dashboard principal
├── components/            # Componentes React
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   ├── DatePicker.tsx
│   ├── ModuleCard.tsx
│   ├── ItemModal.tsx
│   └── FinanceModule.tsx
├── lib/                   # Utilitários e configuração
│   ├── supabaseClient.ts  # Cliente Supabase
│   ├── auth-context.tsx   # Context de autenticação
│   ├── providers.tsx      # Providers (Query, Theme)
│   ├── queries.ts         # React Query hooks
│   └── date.ts            # Helpers de data
├── types/                 # TypeScript types
│   ├── database.ts        # Database types
│   └── index.ts           # App types
├── styles/
│   └── globals.css        # Estilos globais
├── scripts/
│   └── init.sql           # Schema SQL
└── public/
    ├── manifest.json      # PWA manifest
    └── icons/             # App icons
```

## 🐛 Troubleshooting

### Erro de autenticação

- Verifique se as variáveis de ambiente estão corretas
- Confirme que o email redirect está configurado no Supabase (Auth > URL Configuration)
- Adicione `http://localhost:3000/auth/callback` nas redirect URLs

### Dados não aparecem

- Verifique se o RLS está configurado (rode `init.sql`)
- Confirme que o usuário está autenticado
- Olhe o console do navegador para erros

### PWA não instala no iPhone

- Use Safari (não funciona em Chrome no iOS)
- Certifique-se que está em HTTPS (ou localhost)
- Verifique se o manifest.json está acessível

## 📄 Licença

Projeto pessoal - Fase 1 MVP

## 🤝 Contribuindo

Este é um projeto pessoal, mas sugestões são bem-vindas via issues!

## 📞 Suporte

Para dúvidas sobre:

- **Supabase**: [supabase.com/docs](https://supabase.com/docs)
- **Next.js**: [nextjs.org/docs](https://nextjs.org/docs)
- **Primer**: [primer.style](https://primer.style)

---

**Desenvolvido com ❤️ usando GitHub's Primer Design System**
