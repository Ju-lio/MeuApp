# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
e este projeto segue [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2024-11-05

### ✨ Fase 1 MVP - Lançamento Inicial

#### Adicionado

- **Autenticação**

  - Login com Magic Link (email)
  - Logout
  - Session persistente
  - Proteção de rotas
  - Callback handler

- **Interface**

  - Layout responsivo mobile-first
  - Header com menu e avatar
  - Sidebar com navegação
  - Design System Primer (GitHub)
  - Octicons para todos os ícones

- **Dashboard**

  - Visualização de módulos
  - Seletor de data (calendar picker)
  - Grid responsivo de módulos
  - Filtro por data global

- **Módulos Core**

  - Tarefas (com checkbox de conclusão)
  - Inspirações
  - Pensamentos (com opção de tornar público)
  - Financeiro (receitas e despesas)

- **CRUD de Itens**

  - Criar item (modal)
  - Editar item
  - Excluir item
  - Marcar tarefa como concluída
  - Campo de título e descrição

- **Módulo Financeiro**

  - Criar transação
  - Selecionar categoria
  - Tipo (débito/crédito)
  - Sumário mensal (receitas, despesas, saldo)
  - Listagem filtrada por mês
  - Exclusão de transações

- **Categorias**

  - 12 categorias pré-definidas
  - Leitura pública
  - Integração com transações

- **PWA**

  - manifest.json configurado
  - Meta tags para iOS
  - Add to Home Screen suportado
  - Ícones (instruções)

- **Backend (Supabase)**

  - Schema SQL completo
  - 6 tabelas com relacionamentos
  - Row Level Security (RLS)
  - Triggers automáticos
  - Políticas de segurança

- **Documentação**
  - README.md
  - INSTALLATION.md (guia passo a passo)
  - GETTING_STARTED.md (primeiros passos)
  - FASE1_COMPLETE.md (resumo completo)
  - ROADMAP.md (próximas fases)
  - COMMANDS.md (referência rápida)

#### Tecnologias

- Next.js 14.1.0 (App Router)
- React 18.2.0
- TypeScript 5
- Primer React 36.21.0
- Supabase 2.39.3
- TanStack Query 5.17.19
- React Hook Form 7.49.3
- Zod 3.22.4
- Styled Components 6.1.8
- date-fns 3.0.6

#### Segurança

- RLS em todas as tabelas de usuário
- Políticas que isolam dados por auth.uid()
- Service role key não exposta
- Validação com Zod
- Queries tipadas

#### Performance

- Server-side rendering
- React Query com cache
- Code splitting automático
- Otimização Next.js

#### Acessibilidade

- Labels em todos os inputs
- aria-labels em ações
- Keyboard navigation
- Focus visível
- Contraste adequado (Primer)

### 🗄️ Database Schema

#### Tabelas

1. **profiles** - Dados do usuário
2. **modules_definitions** - Módulos globais
3. **user_modules** - Preferências de módulos
4. **items** - Itens genéricos (tarefas, inspirações, pensamentos)
5. **categories** - Categorias públicas
6. **transactions** - Transações financeiras

#### Features do Schema

- UUID primary keys
- Foreign keys com CASCADE
- Timestamps automáticos (created_at, updated_at)
- Triggers para updated_at
- Trigger para criação automática de perfil
- Índices para performance

### 📱 PWA Features

- Manifest configurado
- Service worker ready
- Add to Home Screen (iOS e Android)
- Standalone mode
- Icons (instruções para geração)

### 🎨 UI/UX (Primer)

- 100% componentes Primer React
- Octicons para ícones
- Design tokens do GitHub
- Tipografia GitHub
- Cores padronizadas
- Espaçamentos consistentes
- Mobile-first responsivo

### 🧪 Testado

- Autenticação magic link ✅
- CRUD de itens ✅
- Filtro por data ✅
- Transações financeiras ✅
- Sumário financeiro ✅
- Mobile responsive ✅
- PWA Add to Home Screen ✅

### 📦 Deploy Ready

- Vercel deploy configurado
- Variáveis de ambiente documentadas
- Build otimizado
- Instruções de deploy completas

---

## [Unreleased] - Fase 2 Planejada

### 🎯 Próximas Features

#### Em Desenvolvimento

- [ ] Rich text editor (TipTap)
- [ ] Upload de imagens (Supabase Storage)
- [ ] Tags personalizadas
- [ ] Gráficos financeiros (Recharts)
- [ ] Exportação de dados (JSON, CSV, PDF)

#### Planejado

- [ ] Criação dinâmica de módulos
- [ ] Drag & drop para reordenar
- [ ] Compartilhamento de pensamentos públicos
- [ ] Notificações web push
- [ ] Modo offline avançado

#### Fase 3

- [ ] App nativo (Expo)
- [ ] iOS App Store
- [ ] Google Play Store
- [ ] Push notifications nativas
- [ ] Sincronização offline robusta

---

## Convenções de Versionamento

- **MAJOR** (1.0.0): Mudanças incompatíveis na API
- **MINOR** (0.1.0): Novas funcionalidades compatíveis
- **PATCH** (0.0.1): Correções de bugs

### Fase Mapping

- **0.1.x**: Fase 1 MVP (ATUAL)
- **0.2.x**: Fase 2 Expansão
- **0.3.x**: Fase 3 Preparação App Nativo
- **1.0.0**: Lançamento oficial (App Nativo)

---

## Como Contribuir para o Changelog

Ao adicionar features:

```markdown
### [Unreleased]

#### Adicionado

- Nova feature X

#### Modificado

- Melhorado feature Y

#### Corrigido

- Bug Z

#### Removido

- Feature obsoleta W
```

Ao fazer release:

```markdown
## [0.2.0] - 2024-MM-DD

(Mover itens de Unreleased para cá)
```

---

## 🏷️ Tags Git

```bash
# Criar tag
git tag -a v0.1.0 -m "Fase 1 MVP Release"

# Push tag
git push origin v0.1.0

# Listar tags
git tag
```

---

**📝 Nota:** Este changelog segue [Keep a Changelog](https://keepachangelog.com/).
