# 🔮 Roadmap - Fase 2 e Além

Este documento detalha as próximas features planejadas para o MeuApp.

## 📊 Visão Geral das Fases

### ✅ Fase 1 - MVP (CONCLUÍDA)

- Autenticação
- Dashboard com módulos básicos
- CRUD de itens
- Financeiro básico
- PWA

### 🚧 Fase 2 - Expansão de Features (Próxima)

Prazo estimado: 4-6 semanas

### 🔮 Fase 3 - App Nativo

Prazo estimado: 6-8 semanas após Fase 2

### 🌟 Fase 4 - Features Avançadas

Prazo estimado: TBD

---

## 🎯 Fase 2 - Features Planejadas

### 1. Rich Text Editor (Alta Prioridade)

**Tempo estimado:** 1 semana

**Objetivo:** Permitir formatação de texto nos itens

**Tecnologia:** TipTap (baseado em ProseMirror)

**Features:**

- [ ] Bold, italic, underline
- [ ] Listas (ordenadas e não ordenadas)
- [ ] Links
- [ ] Code blocks
- [ ] Imagens inline
- [ ] Markdown shortcuts

**Implementação:**

```tsx
// components/RichTextEditor.tsx
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
```

**Desafios:**

- Manter design Primer
- Mobile keyboard UX
- Performance com textos longos

---

### 2. Upload de Imagens (Alta Prioridade)

**Tempo estimado:** 1 semana

**Objetivo:** Anexar imagens aos itens

**Tecnologia:** Supabase Storage

**Features:**

- [ ] Upload drag & drop
- [ ] Preview de imagens
- [ ] Compressão automática
- [ ] Galeria de imagens
- [ ] Delete de anexos

**Schema SQL:**

```sql
CREATE TABLE attachments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  item_id uuid REFERENCES items(id) ON DELETE CASCADE,
  file_name text,
  file_path text,
  file_size int,
  mime_type text,
  created_at timestamptz DEFAULT now()
);
```

**Storage Bucket:**

- Nome: `item-attachments`
- Public: No (RLS)
- Max file size: 5MB

---

### 3. Tags Personalizadas (Média Prioridade)

**Tempo estimado:** 3 dias

**Objetivo:** Organizar itens com tags

**Features:**

- [ ] Criar tags customizadas
- [ ] Cores para tags
- [ ] Filtrar por tag
- [ ] Auto-complete ao digitar #tag
- [ ] Tag cloud

**Schema SQL:**

```sql
CREATE TABLE tags (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id),
  name text,
  color text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE item_tags (
  item_id uuid REFERENCES items(id) ON DELETE CASCADE,
  tag_id uuid REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (item_id, tag_id)
);
```

**UI:**

- Input com autocomplete (Primer Autocomplete)
- Badge colorido (Primer Label)

---

### 4. Criação Dinâmica de Módulos (Média Prioridade)

**Tempo estimado:** 1 semana

**Objetivo:** Usuário criar seus próprios módulos

**Features:**

- [ ] Modal de criação de módulo
- [ ] Nome, ícone, cor customizáveis
- [ ] Templates pré-definidos
- [ ] Campos customizáveis
- [ ] Arrastar para reordenar

**Schema SQL:**

```sql
ALTER TABLE modules_definitions
  ADD COLUMN user_id uuid REFERENCES profiles(id),
  ADD COLUMN is_custom boolean DEFAULT false;

CREATE TABLE module_fields (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id uuid REFERENCES modules_definitions(id),
  field_name text,
  field_type text, -- 'text', 'number', 'date', 'boolean'
  required boolean DEFAULT false,
  position int
);
```

**UI:**

- Form builder com drag & drop
- Preview em tempo real

---

### 5. Drag & Drop para Reordenar (Baixa Prioridade)

**Tempo estimado:** 2 dias

**Objetivo:** Reordenar módulos visualmente

**Tecnologia:** dnd-kit ou react-beautiful-dnd

**Features:**

- [ ] Arrastar cards de módulos
- [ ] Feedback visual ao arrastar
- [ ] Salvar posição automaticamente

**Implementação:**

```tsx
import { DndContext, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
```

---

### 6. Compartilhamento de Pensamentos Públicos (Média Prioridade)

**Tempo estimado:** 1 semana

**Objetivo:** Feed público de pensamentos

**Features:**

- [ ] Feed público (sem auth)
- [ ] Like/react em pensamentos
- [ ] Comentários
- [ ] Perfil público
- [ ] URL compartilhável

**Schema SQL:**

```sql
CREATE TABLE thought_reactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  thought_id uuid REFERENCES items(id),
  user_id uuid REFERENCES profiles(id),
  reaction_type text, -- 'like', 'love', 'think'
  created_at timestamptz DEFAULT now(),
  UNIQUE(thought_id, user_id, reaction_type)
);

CREATE TABLE thought_comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  thought_id uuid REFERENCES items(id),
  user_id uuid REFERENCES profiles(id),
  content text,
  created_at timestamptz DEFAULT now()
);
```

**Páginas:**

- `/public/thoughts` - Feed público
- `/profile/[username]` - Perfil público

---

### 7. Notificações Web Push (Baixa Prioridade)

**Tempo estimado:** 1 semana

**Objetivo:** Lembretes e notificações

**Tecnologia:** Web Push API + Service Worker

**Features:**

- [ ] Permission request
- [ ] Notificação de lembrete
- [ ] Notificação de interação (like, comment)
- [ ] Configurações de notificação

**Limitações:**

- iOS Safari: suporte limitado
- Requer HTTPS

**Implementação:**

```tsx
// lib/notifications.ts
async function requestNotificationPermission() {
  if ("Notification" in window && "serviceWorker" in navigator) {
    const permission = await Notification.requestPermission();
    // ...
  }
}
```

---

### 8. Gráficos Financeiros (Alta Prioridade)

**Tempo estimado:** 3 dias

**Objetivo:** Visualizar finanças graficamente

**Tecnologia:** Recharts (compatível com Primer)

**Features:**

- [ ] Gráfico de linha (evolução mensal)
- [ ] Gráfico de pizza (categorias)
- [ ] Comparação mês a mês
- [ ] Exportar como imagem

**Implementação:**

```tsx
import { LineChart, Line, PieChart, Pie } from "recharts";

// Usar cores Primer
const colors = {
  credit: "var(--color-success-fg)",
  debit: "var(--color-danger-fg)",
};
```

---

### 9. Exportação de Dados (Média Prioridade)

**Tempo estimado:** 2 dias

**Objetivo:** Backup e portabilidade

**Features:**

- [ ] Exportar para JSON
- [ ] Exportar para CSV
- [ ] Exportar para PDF (relatório)
- [ ] Importar dados

**Implementação:**

- API route `/api/export?format=json|csv|pdf`
- Client-side generation (PDF: jsPDF)

---

### 10. Modo Offline Avançado (Baixa Prioridade)

**Tempo estimado:** 2 semanas

**Objetivo:** Funcionar sem conexão

**Tecnologia:** Service Worker + IndexedDB

**Features:**

- [ ] Cache de dados offline
- [ ] Sync queue quando online
- [ ] Indicador de status (online/offline)
- [ ] Conflito resolution

**Desafios:**

- Sincronização complexa
- Conflitos de dados
- Storage limits

---

## 🌟 Fase 3 - App Nativo

### Objetivo

Transformar PWA em app nativo para iOS e Android

### Tecnologia

**Opção A:** Expo (React Native)

- Código compartilhado
- Push notifications nativas
- Melhor performance

**Opção B:** Capacitor

- Reusar código web
- Plugins nativos
- Menos mudanças

### Escolha: Expo (Recomendado)

### Features

- [ ] App iOS nativo
- [ ] App Android nativo
- [ ] Push notifications
- [ ] Câmera integrada
- [ ] Biometria (Face ID, Touch ID)
- [ ] Sync offline robusto
- [ ] Widgets (iOS 14+, Android)

### Processo

1. Criar projeto Expo
2. Migrar componentes web para RN
3. Adaptar Primer para RN (custom components)
4. Testar em simuladores
5. Build e publish

### Tempo Estimado

6-8 semanas

---

## 🚀 Fase 4 - Features Avançadas

### IA e Automação

- [ ] Categorização automática de transações
- [ ] Sugestões de tarefas baseadas em padrões
- [ ] Resumo automático de pensamentos
- [ ] Análise de sentimento

### Colaboração

- [ ] Compartilhar módulos com outros usuários
- [ ] Tarefas colaborativas
- [ ] Orçamento familiar (multi-user)

### Integrações

- [ ] Google Calendar sync
- [ ] Email parsing (bills automáticas)
- [ ] Open Banking API (Brasil)
- [ ] Zapier/Make integration

### Analytics

- [ ] Dashboard de produtividade
- [ ] Hábitos e streaks
- [ ] Goals e tracking
- [ ] Reports customizados

---

## 🛠️ Melhorias Técnicas Planejadas

### Performance

- [ ] Code splitting avançado
- [ ] Image optimization (next/image)
- [ ] Virtual scrolling para listas grandes
- [ ] React Server Components

### Testes

- [ ] Unit tests (Vitest + Testing Library)
- [ ] E2E tests (Playwright)
- [ ] Visual regression tests (Percy)
- [ ] CI/CD com GitHub Actions

### Observabilidade

- [ ] Error tracking (Sentry)
- [ ] Analytics (Vercel Analytics)
- [ ] Performance monitoring (Web Vitals)
- [ ] User session replay (LogRocket)

### Segurança

- [ ] Rate limiting
- [ ] CAPTCHA em login
- [ ] 2FA (optional)
- [ ] Audit log
- [ ] Data encryption at rest

---

## 📅 Timeline Proposto

### Mês 1-2: Fase 2 Core

- Semana 1-2: Rich text + Upload
- Semana 3: Tags
- Semana 4-5: Módulos customizados
- Semana 6-7: Gráficos + Exportação
- Semana 8: Compartilhamento público

### Mês 3-4: Refinamento

- Drag & drop
- Notificações
- Testes
- Bug fixes
- Melhorias UX

### Mês 5-6: Preparação Fase 3

- Setup Expo
- Migração de componentes
- Testes em devices

### Mês 7-12: App Nativo

- Desenvolvimento
- Testes
- Beta testing
- Submit to stores

---

## 🎯 Priorização

### Must Have (Fase 2)

1. ✅ Rich text editor
2. ✅ Upload de imagens
3. ✅ Gráficos financeiros
4. ✅ Exportação de dados

### Should Have (Fase 2)

1. Tags personalizadas
2. Módulos customizados
3. Compartilhamento público

### Nice to Have (Fase 2)

1. Drag & drop
2. Notificações
3. Modo offline avançado

### Future (Fase 3+)

1. App nativo
2. IA features
3. Integrações
4. Colaboração

---

## 💡 Como Contribuir (Você Mesmo!)

### Para cada feature:

1. **Planejamento (1 dia)**

   - Ler especificação acima
   - Criar issues no GitHub
   - Desenhar UI/UX

2. **Implementação (variável)**

   - Criar branch: `feature/nome-da-feature`
   - Desenvolver incrementalmente
   - Testar localmente

3. **Revisão (meio dia)**

   - Code review (você mesmo ou peer)
   - Testar edge cases
   - Verificar acessibilidade

4. **Deploy (1h)**

   - Merge para main
   - Deploy automático (Vercel)
   - Testar em produção

5. **Documentação (1h)**
   - Atualizar README
   - Adicionar ao changelog
   - Screenshots se necessário

---

## 📚 Recursos para Aprender

### Rich Text

- TipTap Docs: https://tiptap.dev
- ProseMirror Guide: https://prosemirror.net/docs/guide/

### File Upload

- Supabase Storage: https://supabase.com/docs/guides/storage
- React Dropzone: https://react-dropzone.js.org/

### React Native

- Expo Docs: https://docs.expo.dev/
- React Native Docs: https://reactnative.dev/

### Graficos

- Recharts: https://recharts.org/
- D3.js (advanced): https://d3js.org/

---

## ✅ Definição de "Done"

Uma feature está completa quando:

- [ ] Código implementado e funcional
- [ ] Testes unitários passando
- [ ] Testado em mobile e desktop
- [ ] Acessível (WCAG 2.1 AA)
- [ ] Documentado (code comments + README)
- [ ] Deploy em produção
- [ ] Usuário testou e aprovou

---

**🚀 O futuro do MeuApp é brilhante!**

Cada feature torna o app mais poderoso e útil. Vá no seu ritmo e divirta-se construindo! 💪✨
