# 📁 Estrutura do Projeto - MeuApp

Mapa completo da organização de arquivos e diretórios.

```
meuApp/
│
├── 📂 app/                           # Next.js App Router (páginas e rotas)
│   ├── layout.tsx                    # Layout raiz com providers
│   ├── page.tsx                      # Página inicial (redirect)
│   │
│   ├── 📂 login/                     # Rota: /login
│   │   └── page.tsx                  # Página de autenticação
│   │
│   ├── 📂 auth/                      # Rota: /auth/*
│   │   └── 📂 callback/              # Rota: /auth/callback
│   │       └── page.tsx              # Handler de callback OAuth
│   │
│   └── 📂 dashboard/                 # Rota: /dashboard
│       └── page.tsx                  # Dashboard principal
│
├── 📂 components/                    # Componentes React reutilizáveis
│   ├── Header.tsx                    # Cabeçalho com menu e avatar
│   ├── Sidebar.tsx                   # Menu lateral de navegação
│   ├── DatePicker.tsx                # Seletor de data customizado
│   ├── ModuleCard.tsx                # Card genérico de módulo
│   ├── ItemModal.tsx                 # Modal de criação/edição de item
│   └── FinanceModule.tsx             # Módulo financeiro específico
│
├── 📂 lib/                           # Utilitários e lógica de negócio
│   ├── supabaseClient.ts             # Cliente Supabase configurado
│   ├── auth-context.tsx              # Context de autenticação
│   ├── providers.tsx                 # Query Client + Theme Provider
│   ├── queries.ts                    # React Query hooks (API calls)
│   └── date.ts                       # Helpers para manipulação de datas
│
├── 📂 types/                         # TypeScript type definitions
│   ├── database.ts                   # Types gerados do schema Supabase
│   └── index.ts                      # Types do domínio da aplicação
│
├── 📂 styles/                        # Estilos globais e CSS
│   └── globals.css                   # CSS global + Primer tokens
│
├── 📂 public/                        # Arquivos estáticos públicos
│   ├── manifest.json                 # PWA manifest
│   │
│   ├── 📂 icons/                     # Ícones do PWA
│   │   ├── README.md                 # Instruções para gerar ícones
│   │   ├── icon-72x72.png            # (a criar)
│   │   ├── icon-96x96.png            # (a criar)
│   │   ├── icon-128x128.png          # (a criar)
│   │   ├── icon-144x144.png          # (a criar)
│   │   ├── icon-152x152.png          # (a criar)
│   │   ├── icon-192x192.png          # (a criar)
│   │   ├── icon-384x384.png          # (a criar)
│   │   └── icon-512x512.png          # (a criar)
│   │
│   └── 📂 screenshots/               # Screenshots para PWA
│       ├── dashboard.png             # (a criar - desktop)
│       └── mobile.png                # (a criar - mobile)
│
├── 📂 scripts/                       # Scripts utilitários
│   └── init.sql                      # Schema SQL inicial do Supabase
│
├── 📂 .next/                         # Build output (gerado, não commitado)
├── 📂 node_modules/                  # Dependências (não commitado)
│
├── 📄 package.json                   # Dependências e scripts npm
├── 📄 package-lock.json              # Lock file de dependências
├── 📄 tsconfig.json                  # Configuração TypeScript
├── 📄 next.config.js                 # Configuração Next.js
├── 📄 .eslintrc.json                 # Configuração ESLint
├── 📄 .editorconfig                  # Configuração do editor
├── 📄 .gitignore                     # Arquivos ignorados pelo Git
├── 📄 .env.local.example             # Exemplo de variáveis de ambiente
├── 📄 .env.local                     # Variáveis de ambiente (não commitado)
│
├── 📖 README.md                      # Documentação principal
├── 📖 INSTALLATION.md                # Guia de instalação passo a passo
├── 📖 GETTING_STARTED.md             # Primeiros passos
├── 📖 FASE1_COMPLETE.md              # Resumo completo da Fase 1
├── 📖 ROADMAP.md                     # Planejamento de fases futuras
├── 📖 COMMANDS.md                    # Comandos úteis de referência
├── 📖 CHANGELOG.md                   # Histórico de mudanças
├── 📖 LICENSE                        # Licença MIT
└── 📖 PROJECT_STRUCTURE.md           # Este arquivo

```

---

## 🗂️ Detalhamento por Pasta

### `/app` - Next.js App Router

Estrutura de rotas do Next.js 14 usando App Router.

- **layout.tsx**: Componente raiz, envolve todas as páginas

  - Providers (React Query, Theme)
  - AuthProvider (contexto de autenticação)
  - Metadata e configurações PWA

- **page.tsx**: Página inicial

  - Redireciona para /login ou /dashboard baseado na autenticação

- **/login**: Autenticação

  - Magic link por email
  - Interface com Primer components

- **/auth/callback**: Callback OAuth

  - Processa retorno do email magic link
  - Estabelece sessão
  - Redireciona para dashboard

- **/dashboard**: Aplicação principal
  - Dashboard com módulos
  - Filtro por data
  - CRUD de itens
  - Módulo financeiro

---

### `/components` - Componentes Reutilizáveis

**Layout Components:**

- `Header.tsx`: TopBar fixa com logo, menu mobile, avatar
- `Sidebar.tsx`: Navegação lateral com links para módulos

**Core Components:**

- `DatePicker.tsx`: Calendário customizado com Primer
- `ModuleCard.tsx`: Card genérico para qualquer módulo
- `ItemModal.tsx`: Modal de criação/edição de itens

**Specialized Components:**

- `FinanceModule.tsx`: Módulo financeiro completo (form + lista + sumário)

**Design:**

- Todos usam Primer React Components
- Styled Components para customização
- Octicons para ícones
- Mobile-first responsivo

---

### `/lib` - Lógica e Utilitários

**Core:**

- `supabaseClient.ts`: Cliente Supabase singleton
  - Configuração com env vars
  - Auto-refresh de token
  - Persistência de sessão

**State Management:**

- `auth-context.tsx`: Context de autenticação

  - State de user, profile, session
  - Hook useAuth()
  - Função signOut()

- `providers.tsx`: Providers globais
  - QueryClientProvider (React Query)
  - ThemeProvider (Primer)
  - ReactQueryDevtools (dev only)

**Data Fetching:**

- `queries.ts`: React Query hooks
  - useModulesDefinitions()
  - useUserModules()
  - useItems()
  - useCreateItem(), useUpdateItem(), useDeleteItem()
  - useCategories()
  - useTransactions()
  - useCreateTransaction(), useDeleteTransaction()
  - calculateFinanceSummary()

**Helpers:**

- `date.ts`: Funções de data
  - formatDate(), formatDateDisplay()
  - toDateString(), parseDate()
  - getCurrentDate()

---

### `/types` - TypeScript Definitions

**database.ts**: Types do schema Supabase

- Gerados automaticamente ou criados manualmente
- Tables, Inserts, Updates
- Enum types

**index.ts**: Types do domínio

- Profile, ModuleDefinition, UserModule
- Item, Category, Transaction
- NewItem, NewTransaction, UpdateUserModule
- ModuleWithVisibility, TransactionWithCategory
- FinanceSummary

---

### `/styles` - Estilos

**globals.css**: Estilos globais

- CSS reset
- Primer design tokens (variáveis CSS)
- Tipografia GitHub
- Utility classes
- Responsive helpers

---

### `/public` - Assets Estáticos

**manifest.json**: PWA manifest

- Nome, descrição, ícones
- Display mode (standalone)
- Theme color
- Shortcuts

**icons/**: Ícones PWA

- Múltiplos tamanhos (72px a 512px)
- Formato PNG
- Maskable icons
- README com instruções de geração

**screenshots/**: Screenshots

- Para PWA stores
- Desktop e mobile

---

### `/scripts` - Scripts

**init.sql**: Schema inicial

- CREATE TABLES
- INDEXES
- RLS POLICIES
- TRIGGERS
- SEED DATA (categorias)
- Comentários explicativos

---

## 🔀 Fluxo de Dados

```
User Action
    ↓
Component (React)
    ↓
React Query Hook (lib/queries.ts)
    ↓
Supabase Client (lib/supabaseClient.ts)
    ↓
Supabase API (Network)
    ↓
PostgreSQL + RLS
    ↓
Response
    ↓
React Query Cache
    ↓
Component Re-render
```

---

## 🔐 Autenticação Flow

```
Login Page
    ↓
Enter Email
    ↓
supabase.auth.signInWithOtp()
    ↓
Email Sent
    ↓
User Clicks Link
    ↓
/auth/callback
    ↓
supabase.auth.getSession()
    ↓
AuthContext Updated
    ↓
Redirect to /dashboard
```

---

## 🎨 UI Component Hierarchy

```
RootLayout
├── Providers (Query + Theme)
│   └── AuthProvider
│       └── Page
│           ├── Header
│           │   ├── Logo
│           │   ├── MenuButton (mobile)
│           │   └── UserAvatar
│           │
│           ├── Sidebar
│           │   └── NavList
│           │       └── NavItems
│           │
│           └── Main (Dashboard)
│               ├── DatePicker
│               │   └── Calendar Popover
│               │
│               ├── ModuleCard (Tasks)
│               │   ├── Header (+)
│               │   ├── ItemList
│               │   │   └── ItemRow
│               │   │       ├── Checkbox
│               │   │       ├── Content
│               │   │       └── Actions (Edit, Delete)
│               │   └── Footer
│               │
│               ├── ModuleCard (Inspirations)
│               ├── ModuleCard (Thoughts)
│               │
│               └── FinanceModule
│                   ├── Summary (Credit, Debit, Balance)
│                   ├── TransactionList
│                   │   └── TransactionRow
│                   └── TransactionModal (Form)
```

---

## 📦 Build Output

Quando você executa `npm run build`:

```
.next/
├── cache/                  # Build cache
├── server/                 # Server-side code
│   ├── app/               # Rotas renderizadas
│   └── chunks/            # Code chunks
├── static/                # Assets estáticos
└── standalone/            # Build standalone (opcional)
```

---

## 🗄️ Database Schema Visual

```
┌─────────────────┐
│    auth.users   │ (Supabase managed)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│    profiles     │ id, email, display_name, avatar_url
└────────┬────────┘
         │
         ├────────────────────────────┐
         │                            │
         ▼                            ▼
┌──────────────────┐         ┌─────────────────┐
│  user_modules    │         │     items       │
├──────────────────┤         ├─────────────────┤
│ user_id          │         │ user_id         │
│ module_key       │         │ module_key      │
│ visible          │         │ title           │
│ position         │         │ content         │
└──────────────────┘         │ date            │
                             │ is_public       │
                             │ completed       │
                             └─────────────────┘
         │
         ▼
┌──────────────────┐         ┌─────────────────┐
│ transactions     │────────▶│   categories    │
├──────────────────┤         ├─────────────────┤
│ user_id          │         │ code            │
│ category_id      │         │ description     │
│ amount           │         └─────────────────┘
│ type             │
│ date             │
│ note             │
└──────────────────┘

┌──────────────────────────┐
│  modules_definitions     │ (Global)
├──────────────────────────┤
│ key (tasks, finance...) │
│ title                    │
│ description              │
│ icon                     │
└──────────────────────────┘
```

---

## 🌐 Rotas da Aplicação

| Rota             | Descrição              | Auth Required |
| ---------------- | ---------------------- | ------------- |
| `/`              | Home (redirect)        | No            |
| `/login`         | Login magic link       | No            |
| `/auth/callback` | OAuth callback         | No            |
| `/dashboard`     | Dashboard principal    | Yes           |
| `/tasks`         | Tarefas (futuro)       | Yes           |
| `/inspirations`  | Inspirações (futuro)   | Yes           |
| `/thoughts`      | Pensamentos (futuro)   | Yes           |
| `/finance`       | Financeiro (futuro)    | Yes           |
| `/categories`    | Categorias (futuro)    | Yes           |
| `/settings`      | Configurações (futuro) | Yes           |

**Nota:** Atualmente, todas as visualizações estão no `/dashboard`. Rotas individuais são planejadas para Fase 2.

---

## 🔧 Configuração de Arquivos

### package.json

- Scripts: dev, build, start, lint, type-check
- Dependencies: produção
- DevDependencies: desenvolvimento

### tsconfig.json

- Configuração TypeScript strict
- Path aliases (@/\*)
- JSX preserve para Next.js

### next.config.js

- Styled components compiler
- React strict mode
- Experimental features

### .eslintrc.json

- Extends next/core-web-vitals
- Custom rules

### .editorconfig

- Indentação: 2 spaces
- Charset: utf-8
- End of line: lf

---

## 📝 Documentação

| Arquivo              | Propósito                            |
| -------------------- | ------------------------------------ |
| README.md            | Visão geral e setup rápido           |
| INSTALLATION.md      | Guia completo passo a passo          |
| GETTING_STARTED.md   | Primeiros passos após instalação     |
| FASE1_COMPLETE.md    | Resumo detalhado da Fase 1           |
| ROADMAP.md           | Planejamento de features futuras     |
| COMMANDS.md          | Referência de comandos úteis         |
| CHANGELOG.md         | Histórico de versões e mudanças      |
| PROJECT_STRUCTURE.md | Estrutura de arquivos (este arquivo) |
| LICENSE              | Licença MIT                          |

---

## 🎯 Convenções de Nomenclatura

### Arquivos e Pastas

- **Components**: PascalCase (Header.tsx, ModuleCard.tsx)
- **Utilities**: camelCase (queries.ts, date.ts)
- **Pages**: lowercase (page.tsx, layout.tsx)
- **Styles**: lowercase (globals.css)
- **Types**: camelCase (database.ts, index.ts)

### Código

- **Components**: PascalCase (function Header())
- **Hooks**: camelCase com 'use' (useAuth, useItems)
- **Functions**: camelCase (formatDate, calculateSummary)
- **Constants**: UPPER_SNAKE_CASE (API_URL)
- **Types/Interfaces**: PascalCase (Profile, ModuleDefinition)

---

## 🚀 Como Navegar no Projeto

### Eu quero...

**...adicionar uma nova página:**

1. Criar pasta em `app/`
2. Adicionar `page.tsx`
3. Opcional: adicionar `layout.tsx` se precisar de layout específico

**...criar um novo componente:**

1. Criar arquivo em `components/`
2. Usar Primer components
3. Exportar como default ou named export

**...adicionar uma nova query:**

1. Editar `lib/queries.ts`
2. Criar hook com useQuery ou useMutation
3. Usar no componente

**...modificar o schema do banco:**

1. Editar `scripts/init.sql`
2. Rodar SQL no Supabase
3. Atualizar `types/database.ts`

**...adicionar estilos globais:**

1. Editar `styles/globals.css`
2. Usar variáveis CSS do Primer

**...debugar:**

1. Console do navegador (F12)
2. React Query Devtools (ícone flutuante)
3. Supabase logs (dashboard)
4. Terminal (npm run dev output)

---

## 📊 Tamanho Estimado do Projeto

| Categoria                | Arquivos | Linhas de Código |
| ------------------------ | -------- | ---------------- |
| TypeScript (app/)        | 5        | ~800             |
| TypeScript (components/) | 6        | ~1500            |
| TypeScript (lib/)        | 5        | ~800             |
| TypeScript (types/)      | 2        | ~400             |
| CSS                      | 1        | ~200             |
| SQL                      | 1        | ~300             |
| Config files             | 6        | ~100             |
| Documentation            | 8        | ~5000            |
| **TOTAL**                | **34**   | **~9100**        |

**Nota:** Linhas de código incluem comentários e espaços em branco.

---

## 🎓 Aprendendo a Estrutura

### Para iniciantes:

1. Comece lendo `README.md`
2. Siga `INSTALLATION.md`
3. Explore `app/page.tsx` (home)
4. Veja `app/dashboard/page.tsx` (principal)
5. Entenda `lib/queries.ts` (dados)

### Para desenvolvedores:

1. Revise `types/index.ts` (domínio)
2. Estude `lib/queries.ts` (API)
3. Analise `components/` (UI)
4. Leia `scripts/init.sql` (schema)
5. Configure debugger no VS Code

---

**📌 Este arquivo é mantido atualizado com a estrutura do projeto.**
