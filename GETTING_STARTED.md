# 🚀 Próximos Passos - Começando com o MeuApp

Parabéns! A Fase 1 do MeuApp está completa. Aqui está o que fazer agora.

## 📝 Passo a Passo Imediato

### 1. Instalar Dependências (5 min)

```powershell
cd c:\Users\julio.castro\Documents\meuApp
npm install
```

Aguarde a instalação completar. Isso pode levar 2-3 minutos.

### 2. Criar Conta Supabase (10 min)

1. Acesse https://supabase.com
2. Clique em "Start your project"
3. Faça login com GitHub
4. Clique em "New Project"
5. Preencha:
   - Nome: `meuapp`
   - Password: Crie uma senha forte e **ANOTE**
   - Region: `South America (São Paulo)`
6. Aguarde 2 minutos para o projeto ser criado

### 3. Configurar Banco de Dados (5 min)

1. No projeto Supabase, clique em **SQL Editor** (menu lateral)
2. Clique em **"New query"**
3. Abra o arquivo `scripts/init.sql` no VS Code
4. Copie TODO o conteúdo (Ctrl+A, Ctrl+C)
5. Cole no SQL Editor do Supabase
6. Clique em **"Run"** (ou Ctrl+Enter)
7. Aguarde e verifique se aparece "Success" para cada comando

### 4. Copiar Credenciais (2 min)

1. No Supabase, vá para **Settings** > **API**
2. Copie os seguintes valores:

**Project URL:**

```
https://xxxxxxxxxxxxx.supabase.co
```

**anon/public key (clique em "Copy"):**

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSI...
```

**service_role key (clique em "Reveal" e depois "Copy"):**

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSI...
```

### 5. Configurar Variáveis de Ambiente (3 min)

1. No VS Code, copie o arquivo de exemplo:

```powershell
copy .env.local.example .env.local
```

2. Abra `.env.local` no editor

3. Substitua os valores com suas credenciais:

```env
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO-AQUI.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=SUA_CHAVE_ANON_COMPLETA_AQUI
SUPABASE_SERVICE_ROLE_KEY=SUA_CHAVE_SERVICE_ROLE_COMPLETA_AQUI
```

4. Salve o arquivo (Ctrl+S)

### 6. Configurar Redirect URLs (2 min)

1. No Supabase, vá para **Authentication** > **URL Configuration**
2. Em **Redirect URLs**, adicione:

```
http://localhost:3000/auth/callback
```

3. Clique em **Save**

### 7. Rodar o App (1 min)

```powershell
npm run dev
```

Aguarde aparecer:

```
▲ Next.js 14.1.0
- Local: http://localhost:3000
Ready in X.Xs
```

### 8. Testar! (5 min)

1. Abra http://localhost:3000 no navegador
2. Digite seu email
3. Clique em "Enviar link mágico"
4. Verifique seu email (pode demorar 1-2 min)
5. Clique no link do email
6. Você será redirecionado para o dashboard!

---

## 🎯 Primeiras Ações no App

### Teste os Módulos

1. **Adicionar uma Tarefa**

   - No card "Tarefas", clique no **+**
   - Digite: "Testar o MeuApp"
   - Clique em "Salvar"
   - Marque o checkbox para completar

2. **Adicionar uma Inspiração**

   - No card "Inspirações", clique no **+**
   - Digite: "Criar um app incrível!"
   - Adicione uma descrição
   - Salve

3. **Adicionar um Pensamento**

   - No card "Pensamentos", clique no **+**
   - Escreva algo pessoal
   - Marque "Tornar público" se quiser
   - Salve

4. **Adicionar uma Transação**
   - No módulo "Financeiro", clique no **+**
   - Título: "Salário"
   - Categoria: "Salário"
   - Valor: 5000
   - Tipo: Receita
   - Salve
   - Veja o sumário atualizar!

### Teste o Seletor de Data

1. Clique no ícone de **calendário** no topo
2. Escolha outra data
3. Adicione itens nessa data
4. Volte para hoje
5. Veja que os itens mudam conforme a data

---

## 📱 Adicionar ao iPhone (Opcional)

### Requisitos:

- iPhone com iOS 11.3+
- Safari (não funciona em outros navegadores)

### Passos:

**Primeiro, você precisa fazer deploy:**

1. Siga a seção "Deploy no Vercel" do `INSTALLATION.md`
2. Aguarde o deploy completar
3. Anote a URL (ex: `https://meuapp.vercel.app`)

**Depois, no iPhone:**

1. Abra `https://meuapp.vercel.app` no Safari
2. Toque no ícone **Compartilhar** (quadrado com seta ↑)
3. Role para baixo
4. Toque em **"Adicionar à Tela de Início"**
5. (Opcional) Edite o nome
6. Toque em **"Adicionar"**

Agora você tem um ícone na tela inicial! 🎉

---

## 🛠️ Customizações Iniciais

### Adicionar Categorias Personalizadas

No Supabase:

1. Vá para **Table Editor** > **categories**
2. Clique em **"Insert"** > **"Insert row"**
3. Preencha:
   - code: `PETS` (sempre MAIÚSCULAS)
   - description: `Pets e Animais`
4. Salve

Ou via SQL:

```sql
INSERT INTO categories (code, description) VALUES
  ('PETS', 'Pets e Animais'),
  ('SUBSCRIPTIONS', 'Assinaturas'),
  ('TRAVEL', 'Viagens');
```

### Alterar Nome de Exibição

No código, edite `app/layout.tsx`:

```tsx
export const metadata: Metadata = {
  title: "Seu Nome Aqui - Dashboard",
  // ...
};
```

---

## 🐛 Problemas Comuns

### "Cannot find module"

**Solução:**

```powershell
Remove-Item -Recurse -Force node_modules
npm install
```

### Email não chega

**Causas:**

- Verifique spam/lixo eletrônico
- Aguarde 1-2 minutos
- No Supabase, vá para Auth > Logs para ver se o email foi enviado

**Solução alternativa:**

- Use outro email (Gmail funciona bem)

### Erro 400 ao fazer login

**Causa:** Redirect URL não configurada

**Solução:**

1. No Supabase: Authentication > URL Configuration
2. Adicione `http://localhost:3000/auth/callback`
3. Salve

### Página em branco

**Causa:** Erro de JavaScript

**Solução:**

1. Abra DevTools (F12)
2. Veja console para erros
3. Verifique se `.env.local` está correto
4. Reinicie o servidor (`Ctrl+C` e `npm run dev`)

---

## 📊 Monitoramento

### Ver Logs do Supabase

1. **Authentication Logs:**

   - Authentication > Logs
   - Veja tentativas de login

2. **Database Logs:**

   - Database > Logs
   - Veja queries executadas

3. **API Logs:**
   - Settings > API
   - Veja requisições

### Ver Erros no Navegador

1. Abra DevTools (F12)
2. Vá para "Console"
3. Veja mensagens de erro em vermelho
4. Copie e pesquise no Google se necessário

---

## 🎓 Aprendendo Mais

### Documentação Essencial

- **Next.js:** https://nextjs.org/docs
- **Supabase:** https://supabase.com/docs
- **Primer React:** https://primer.style/react
- **React Query:** https://tanstack.com/query/latest

### Tutoriais Recomendados

1. **Next.js App Router:**
   https://nextjs.org/docs/app

2. **Supabase Auth:**
   https://supabase.com/docs/guides/auth

3. **React Query:**
   https://tanstack.com/query/latest/docs/react/overview

---

## 🚀 Fazendo Deploy

Quando estiver pronto para colocar online:

1. **Prepare o código:**

```powershell
git init
git add .
git commit -m "Initial commit"
```

2. **Crie repositório no GitHub:**

   - Vá para github.com/new
   - Nome: `meuapp`
   - Clique em "Create repository"

3. **Envie o código:**

```powershell
git remote add origin https://github.com/SEU-USUARIO/meuapp.git
git branch -M main
git push -u origin main
```

4. **Deploy no Vercel:**
   - Acesse vercel.com
   - Login com GitHub
   - Import o repositório `meuapp`
   - Adicione as variáveis de ambiente
   - Deploy!

**Veja detalhes completos em `INSTALLATION.md`**

---

## ✅ Checklist de Sucesso

- [ ] Dependências instaladas sem erro
- [ ] Projeto Supabase criado
- [ ] SQL executado com sucesso
- [ ] `.env.local` configurado
- [ ] Redirect URLs configuradas
- [ ] `npm run dev` rodando
- [ ] Login funcionando
- [ ] Dashboard aparecendo
- [ ] Consegue adicionar tarefas
- [ ] Consegue adicionar transações
- [ ] Seletor de data funciona

Se todos estiverem ✅, parabéns! Você está pronto para usar o MeuApp! 🎉

---

## 🆘 Precisa de Ajuda?

### 1. Verifique a documentação

- `README.md` - Visão geral
- `INSTALLATION.md` - Setup detalhado
- `FASE1_COMPLETE.md` - Funcionalidades

### 2. Verifique logs

- Console do navegador (F12)
- Terminal onde roda `npm run dev`
- Supabase logs

### 3. Google é seu amigo

- Copie a mensagem de erro
- Pesquise no Google
- Stack Overflow geralmente tem respostas

### 4. Comunidades

- Supabase Discord: discord.supabase.com
- Next.js Discord: nextjs.org/discord
- Reddit: r/nextjs, r/supabase

---

## 🎯 Objetivo Final

**Você deve conseguir:**

1. ✅ Fazer login com seu email
2. ✅ Ver o dashboard
3. ✅ Adicionar tarefas/inspirações/pensamentos
4. ✅ Gerenciar finanças
5. ✅ Trocar entre datas
6. ✅ Usar em qualquer dispositivo

**Se consegue fazer tudo isso, a Fase 1 está COMPLETA! 🚀**

---

## 🌟 Próximas Melhorias (Você Escolhe!)

### Rápidas (1-2h cada):

- [ ] Mudar cores do tema
- [ ] Adicionar mais categorias
- [ ] Criar ícones personalizados
- [ ] Adicionar campo de notas em tarefas

### Médias (1 dia cada):

- [ ] Rich text editor
- [ ] Upload de imagens
- [ ] Tags personalizadas
- [ ] Gráficos financeiros

### Avançadas (1 semana cada):

- [ ] Modo offline
- [ ] Push notifications
- [ ] App nativo (Expo)
- [ ] Compartilhamento social

---

**🎉 Divirta-se usando o MeuApp!**

Se tudo funcionou, você agora tem um dashboard pessoal completo e funcional!

**Próximo passo:** Use diariamente e veja como organiza sua vida! 📱✨
