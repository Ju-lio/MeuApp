# ⚡ Comandos Úteis - MeuApp

Referência rápida de comandos para desenvolvimento.

## 📦 NPM / Gerenciamento de Pacotes

### Instalação

```powershell
# Instalar todas as dependências
npm install

# Instalar pacote específico
npm install nome-do-pacote

# Instalar como dev dependency
npm install -D nome-do-pacote

# Atualizar dependências
npm update

# Verificar pacotes desatualizados
npm outdated

# Limpar cache e reinstalar
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

## 🚀 Desenvolvimento

### Servidor de Desenvolvimento

```powershell
# Iniciar dev server
npm run dev

# Build para produção
npm run build

# Iniciar servidor de produção local
npm start

# Lint (verificar erros)
npm run lint

# Type check (verificar tipos TypeScript)
npm run type-check
```

### Acessar

- Local: http://localhost:3000
- Rede: http://SEU-IP:3000 (para testar em mobile)

## 🗄️ Supabase

### CLI (Opcional - Instalar)

```powershell
npm install -g supabase

# Login
supabase login

# Link projeto local
supabase link --project-ref SEU-PROJECT-ID

# Executar migrations
supabase db push

# Gerar types
supabase gen types typescript --project-id SEU-PROJECT-ID > types/database.ts
```

### SQL Direto no Dashboard

1. Acesse supabase.com/dashboard
2. Selecione seu projeto
3. SQL Editor > New query
4. Cole o SQL e execute

### Exemplos de Queries Úteis

**Ver todos os usuários:**

```sql
SELECT * FROM profiles;
```

**Ver itens de um usuário:**

```sql
SELECT * FROM items
WHERE user_id = 'UUID-DO-USUARIO'
ORDER BY created_at DESC;
```

**Ver transações do mês:**

```sql
SELECT
  t.*,
  c.description as category_name
FROM transactions t
LEFT JOIN categories c ON t.category_id = c.id
WHERE user_id = 'UUID-DO-USUARIO'
  AND date >= '2024-01-01'
  AND date <= '2024-01-31'
ORDER BY date DESC;
```

**Adicionar categoria:**

```sql
INSERT INTO categories (code, description) VALUES
  ('NOVO_CODIGO', 'Nova Categoria');
```

**Limpar dados de teste:**

```sql
-- CUIDADO! Isso apaga TUDO do usuário
DELETE FROM items WHERE user_id = 'UUID-DO-USUARIO';
DELETE FROM transactions WHERE user_id = 'UUID-DO-USUARIO';
```

**Estatísticas:**

```sql
-- Contar itens por módulo
SELECT module_key, COUNT(*) as total
FROM items
WHERE user_id = 'UUID-DO-USUARIO'
GROUP BY module_key;

-- Saldo total
SELECT
  SUM(CASE WHEN type = 'credit' THEN amount ELSE 0 END) as total_credit,
  SUM(CASE WHEN type = 'debit' THEN amount ELSE 0 END) as total_debit,
  SUM(CASE WHEN type = 'credit' THEN amount ELSE -amount END) as balance
FROM transactions
WHERE user_id = 'UUID-DO-USUARIO';
```

## 🔧 Git

### Setup Inicial

```powershell
# Inicializar repo
git init

# Adicionar remote
git remote add origin https://github.com/USUARIO/REPO.git

# Primeiro commit
git add .
git commit -m "Initial commit"
git push -u origin main
```

### Workflow Diário

```powershell
# Ver status
git status

# Adicionar arquivos
git add .

# Commit
git commit -m "Descrição das mudanças"

# Push
git push

# Pull (pegar mudanças)
git pull

# Ver histórico
git log --oneline

# Desfazer mudanças não commitadas
git checkout -- arquivo.ts

# Desfazer último commit (mantém mudanças)
git reset --soft HEAD~1
```

### Branches

```powershell
# Criar e mudar para nova branch
git checkout -b feature/nova-feature

# Listar branches
git branch

# Mudar de branch
git checkout main

# Merge branch para main
git checkout main
git merge feature/nova-feature

# Deletar branch
git branch -d feature/nova-feature
```

## 🚢 Deploy

### Vercel

```powershell
# Instalar CLI (opcional)
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy para produção
vercel --prod
```

### Via GitHub (Recomendado)

1. Push para GitHub
2. Vercel detecta automaticamente
3. Deploy automático em cada push

### Variáveis de Ambiente no Vercel

```powershell
# Via CLI
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add SUPABASE_SERVICE_ROLE_KEY

# Via Dashboard
# Settings > Environment Variables
```

## 🧪 Debug

### Ver Logs no Terminal

```powershell
# Servidor Next.js mostra logs aqui
npm run dev

# Ver apenas erros
npm run dev 2>&1 | Select-String -Pattern "error"
```

### DevTools (Navegador)

```
# Abrir
F12 ou Ctrl+Shift+I

# Console: Ver erros JavaScript
# Network: Ver requisições
# Application: Ver localStorage, cookies
# React DevTools: Inspecionar componentes
```

### React Query DevTools

- Já incluído no projeto
- Clique no ícone flutuante (dev only)
- Veja queries, cache, mutations

### Supabase Logs

1. Dashboard > Logs
2. Filtrar por tipo (Auth, Database, API)
3. Ver detalhes de erros

## 🎨 Customização

### Mudar Cores (Primer Tokens)

Edite `styles/globals.css`:

```css
:root {
  --color-accent-emphasis: #0969da; /* Azul padrão GitHub */
  /* Mude para sua cor preferida */
  --color-accent-emphasis: #8250df; /* Roxo */
  --color-accent-emphasis: #1a7f37; /* Verde */
}
```

### Adicionar Fonte Customizada

```css
/* styles/globals.css */
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap");

html,
body {
  font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
}
```

### Mudar Ícone do App

1. Gere ícones em https://realfavicongenerator.net/
2. Substitua arquivos em `public/icons/`
3. Atualize `public/manifest.json`

## 📊 Performance

### Analisar Bundle Size

```powershell
# Build e ver tamanhos
npm run build

# Analisar bundle (adicionar ao package.json primeiro)
npm install -D @next/bundle-analyzer
ANALYZE=true npm run build
```

### Lighthouse Audit

1. Abra Chrome DevTools
2. Lighthouse tab
3. Generate Report
4. Veja scores e sugestões

### Web Vitals

- Já configurado no projeto
- Ver em Vercel Analytics (depois do deploy)

## 🔍 Troubleshooting

### Limpar Tudo e Recomeçar

```powershell
# Parar servidor (Ctrl+C)

# Limpar cache do Next
Remove-Item -Recurse -Force .next

# Limpar node_modules
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json

# Reinstalar
npm install

# Reiniciar
npm run dev
```

### Porta 3000 Já em Uso

```powershell
# Rodar em outra porta
$env:PORT=3001; npm run dev

# Ou matar processo na porta 3000
# Encontrar PID
netstat -ano | findstr :3000

# Matar processo (substitua PID)
taskkill /PID NUMERO /F
```

### Erro de TypeScript

```powershell
# Gerar types novos
npm run type-check

# Ver erros detalhados
npx tsc --noEmit
```

## 📱 Testar Mobile

### Em Dispositivo Real (Mesma Rede WiFi)

```powershell
# 1. Descobrir seu IP local
ipconfig

# Procure por "Endereço IPv4": 192.168.X.X

# 2. Iniciar servidor
npm run dev

# 3. No celular, acesse:
# http://192.168.X.X:3000
```

### Simuladores

**iOS Simulator (Mac only):**

```bash
# Instalar Xcode
# Abrir Simulator
open -a Simulator
```

**Android Emulator:**

```powershell
# Instalar Android Studio
# AVD Manager > Create Device
```

**Browser DevTools (Rápido):**

1. Chrome DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Selecione device (iPhone, Pixel, etc.)

## 🔐 Segurança

### Verificar Variáveis de Ambiente

```powershell
# NUNCA commitar .env.local!
# Verificar se está no .gitignore
Get-Content .gitignore | Select-String ".env"

# Ver variáveis (obscurecido)
npm run dev
# Veja no output se variáveis estão carregadas
```

### Rodar Audit de Segurança

```powershell
npm audit

# Fix automaticamente
npm audit fix

# Fix forçado (pode quebrar)
npm audit fix --force
```

## 📚 Atalhos Úteis

### VS Code

```
Ctrl+P          → Buscar arquivo
Ctrl+Shift+P    → Command palette
Ctrl+B          → Toggle sidebar
Ctrl+`          → Toggle terminal
Ctrl+/          → Comentar linha
Alt+Shift+F     → Formatar documento
F2              → Renomear símbolo
Ctrl+Click      → Ir para definição
```

### Windows Terminal / PowerShell

```
Ctrl+C          → Parar processo
Ctrl+L          → Limpar tela
Tab             → Autocomplete
↑ ↓             → Histórico de comandos
```

## 🎯 Comandos One-Liner Úteis

### Contar linhas de código

```powershell
(Get-ChildItem -Recurse -Include *.tsx,*.ts,*.css | Get-Content).Length
```

### Buscar em arquivos

```powershell
Get-ChildItem -Recurse -Include *.tsx,*.ts | Select-String "useState"
```

### Backup do projeto

```powershell
$date = Get-Date -Format "yyyy-MM-dd"
Compress-Archive -Path . -DestinationPath "..\meuapp-backup-$date.zip"
```

### Ver tamanho do projeto

```powershell
(Get-ChildItem -Recurse | Measure-Object -Property Length -Sum).Sum / 1MB
```

## 🆘 Help!

### Comandos Rápidos de Emergência

```powershell
# Tudo quebrado? Resetar completamente:
git stash  # Salvar mudanças
git clean -fdx  # Limpar tudo
npm install
npm run dev

# Voltar para commit anterior:
git log --oneline  # Ver commits
git checkout HASH-DO-COMMIT  # Voltar no tempo

# Criar branch de emergência:
git checkout -b backup-$(Get-Date -Format "yyyy-MM-dd")
git add .
git commit -m "Backup antes de mudança grande"
```

---

## 📞 Links Rápidos

- **Projeto Local:** http://localhost:3000
- **Supabase Dashboard:** https://app.supabase.com
- **Vercel Dashboard:** https://vercel.com/dashboard
- **GitHub Repo:** https://github.com/SEU-USUARIO/meuapp

---

**💡 Dica:** Adicione este arquivo aos favoritos para referência rápida!
