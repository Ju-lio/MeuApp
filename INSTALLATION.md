# 🚀 Guia de Instalação - MeuApp Fase 1

Este guia detalha TODOS os passos necessários para configurar e rodar o MeuApp localmente e fazer deploy.

## 📋 Checklist Rápido

- [ ] Node.js 18+ instalado
- [ ] Conta Supabase criada
- [ ] Projeto Supabase configurado
- [ ] Variáveis de ambiente configuradas
- [ ] Dependências instaladas
- [ ] App rodando localmente
- [ ] Deploy no Vercel (opcional)

---

## 1️⃣ Preparação do Ambiente

### Instalar Node.js

**Windows:**

1. Baixe em [nodejs.org](https://nodejs.org)
2. Instale a versão LTS (18.x ou superior)
3. Verifique a instalação:

```powershell
node --version
npm --version
```

### Clonar ou navegar para o projeto

Se você já tem o código:

```powershell
cd c:\Users\julio.castro\Documents\meuApp
```

---

## 2️⃣ Configurar Supabase

### Criar conta e projeto

1. Acesse [supabase.com](https://supabase.com)
2. Clique em "Start your project"
3. Faça login com GitHub (recomendado)
4. Clique em "New Project"
5. Preencha:
   - **Nome**: meuapp (ou qualquer nome)
   - **Database Password**: Anote esta senha! (você vai precisar)
   - **Region**: South America (São Paulo) - mais próximo do Brasil
   - **Pricing Plan**: Free
6. Clique em "Create new project" e aguarde ~2 minutos

### Executar o SQL Schema

1. No projeto criado, vá para **SQL Editor** (menu lateral)
2. Clique em "New query"
3. Copie TODO o conteúdo do arquivo `scripts/init.sql`
4. Cole no editor
5. Clique em "Run" (ou pressione Ctrl+Enter)
6. Você deve ver mensagem de sucesso para cada comando

### Copiar credenciais

1. Vá para **Settings** > **API** (menu lateral)
2. Copie os seguintes valores:
   - **Project URL**: algo como `https://xxxxx.supabase.co`
   - **anon/public key**: Uma chave longa começando com `eyJ...`
   - **service_role key**: Clique em "Reveal" e copie (ATENÇÃO: mantenha secreta!)

---

## 3️⃣ Configurar Projeto Local

### Instalar dependências

```powershell
npm install
```

Aguarde a instalação completa (~2-3 minutos na primeira vez).

### Configurar variáveis de ambiente

1. Copie o arquivo de exemplo:

```powershell
copy .env.local.example .env.local
```

2. Abra `.env.local` no VS Code ou editor de texto
3. Substitua os valores:

```env
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=SUA_CHAVE_ANON_AQUI
SUPABASE_SERVICE_ROLE_KEY=SUA_CHAVE_SERVICE_ROLE_AQUI
```

**Exemplo real:**

```env
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijk.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

4. Salve o arquivo

---

## 4️⃣ Configurar Email Redirect (Supabase)

Para o Magic Link funcionar:

1. No Supabase, vá para **Authentication** > **URL Configuration**
2. Em **Redirect URLs**, adicione:
   ```
   http://localhost:3000/auth/callback
   ```
3. Se for fazer deploy, adicione também:
   ```
   https://seu-app.vercel.app/auth/callback
   ```
4. Clique em "Save"

---

## 5️⃣ Executar Localmente

### Iniciar servidor de desenvolvimento

```powershell
npm run dev
```

Você verá:

```
  ▲ Next.js 14.1.0
  - Local:        http://localhost:3000
  - Ready in 2.5s
```

### Testar a aplicação

1. Abra o navegador em [http://localhost:3000](http://localhost:3000)
2. Você será redirecionado para `/login`
3. Digite seu email
4. Clique em "Enviar link mágico"
5. Verifique sua caixa de entrada
6. Clique no link do email
7. Você será redirecionado para o dashboard!

### Primeira experiência

- **Dashboard** aparece com módulos vazios
- Clique no **+** em "Tarefas" para adicionar uma tarefa
- Mude a **data** no seletor de calendário
- Adicione uma **transação financeira**

---

## 6️⃣ Deploy no Vercel (Produção)

### Preparar repositório Git

1. Inicialize Git (se ainda não fez):

```powershell
git init
git add .
git commit -m "Initial commit - MeuApp Fase 1"
```

2. Crie repositório no GitHub:

   - Vá para [github.com/new](https://github.com/new)
   - Nome: `meuapp`
   - Visibilidade: Private (recomendado)
   - Clique em "Create repository"

3. Envie o código:

```powershell
git remote add origin https://github.com/SEU-USUARIO/meuapp.git
git branch -M main
git push -u origin main
```

### Deploy no Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Faça login com GitHub
3. Clique em "Add New" > "Project"
4. Selecione o repositório `meuapp`
5. Configure:

   - **Framework Preset**: Next.js (detectado automaticamente)
   - **Build Command**: `npm run build` (padrão)
   - **Output Directory**: `.next` (padrão)

6. **Adicione as variáveis de ambiente**:
   Clique em "Environment Variables" e adicione:

   ```
   Name: NEXT_PUBLIC_SUPABASE_URL
   Value: https://SEU-PROJETO.supabase.co

   Name: NEXT_PUBLIC_SUPABASE_ANON_KEY
   Value: SUA_CHAVE_ANON

   Name: SUPABASE_SERVICE_ROLE_KEY
   Value: SUA_CHAVE_SERVICE_ROLE
   ```

7. Clique em "Deploy"

8. Aguarde o build (~2-3 minutos)

### Atualizar Supabase com URL de produção

1. Copie a URL do Vercel (ex: `https://meuapp.vercel.app`)
2. No Supabase, vá para **Authentication** > **URL Configuration**
3. Em **Site URL**, coloque: `https://meuapp.vercel.app`
4. Em **Redirect URLs**, adicione: `https://meuapp.vercel.app/auth/callback`
5. Salve

### Testar em produção

1. Acesse `https://meuapp.vercel.app`
2. Faça login com magic link
3. Teste todas as funcionalidades

---

## 7️⃣ Adicionar à Tela Inicial (iPhone)

### No Safari do iPhone:

1. Abra `https://meuapp.vercel.app`
2. Toque no ícone de **Compartilhar** (quadrado com seta para cima)
3. Role para baixo
4. Toque em **"Adicionar à Tela de Início"**
5. Edite o nome se quiser
6. Toque em **"Adicionar"**

O app agora funciona como aplicativo nativo!

---

## 8️⃣ Administração

### Adicionar novas categorias

**Via Supabase Dashboard:**

1. Vá para **Table Editor** > **categories**
2. Clique em "Insert" > "Insert row"
3. Preencha:
   - `code`: CODIGO_MAIUSCULO
   - `description`: Descrição amigável
4. Salve

**Via SQL:**

```sql
INSERT INTO categories (code, description) VALUES
  ('PETS', 'Pets e Animais'),
  ('GIFTS', 'Presentes');
```

### Ver dados dos usuários

1. **Table Editor** > **profiles**: Ver perfis
2. **Table Editor** > **items**: Ver todos os itens
3. **Table Editor** > **transactions**: Ver transações

### Backup do banco

1. Vá para **Database** > **Backups**
2. Backups automáticos no plano gratuito (7 dias)
3. Para backup manual: use pg_dump (avançado)

---

## 9️⃣ Troubleshooting

### "Cannot find module" ao rodar npm run dev

**Solução:**

```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

### Email do magic link não chega

1. Verifique spam/lixo eletrônico
2. Confirme que o email está correto
3. No Supabase, vá para **Authentication** > **Email Templates** e verifique se está habilitado
4. Teste com outro email

### Erro "Invalid API key"

1. Verifique se `.env.local` tem as chaves corretas
2. Reinicie o servidor (`Ctrl+C` e `npm run dev` novamente)
3. Confirme que copiou as chaves do projeto correto no Supabase

### Build falha no Vercel

1. Verifique se as variáveis de ambiente estão configuradas
2. Veja os logs de build para identificar erros
3. Teste build localmente: `npm run build`

### Dados não aparecem no dashboard

1. Verifique console do navegador (F12)
2. Confirme que está autenticado
3. Verifique se RLS está configurado (rode init.sql novamente)

---

## 🎯 Próximos Passos

Agora que a Fase 1 está funcionando:

- ✅ Teste todas as funcionalidades
- ✅ Adicione itens de teste
- ✅ Experimente diferentes datas
- ✅ Crie transações financeiras
- ✅ Personalize os módulos (futura feature)

### Fase 2 (Planejada):

- Rich text editor para itens
- Anexos e imagens (Supabase Storage)
- Tags personalizadas
- Criação de módulos customizados
- Compartilhamento de pensamentos públicos

---

## 📞 Links Úteis

- **Documentação Next.js**: [nextjs.org/docs](https://nextjs.org/docs)
- **Supabase Docs**: [supabase.com/docs](https://supabase.com/docs)
- **Primer React**: [primer.style/react](https://primer.style/react)
- **React Query**: [tanstack.com/query](https://tanstack.com/query/latest)

---

**✨ Parabéns! Você configurou com sucesso o MeuApp Fase 1!**
