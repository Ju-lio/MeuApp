# PWA Icons - MeuApp

## 📱 Ícones Necessários

Para um PWA completo, você precisa criar ícones nos seguintes tamanhos:

- 72x72
- 96x96
- 128x128
- 144x144
- 152x152
- 192x192
- 384x384
- 512x512

## 🎨 Como Criar os Ícones

### Opção 1: Ferramenta Online (Recomendado)

Use [realfavicongenerator.net](https://realfavicongenerator.net/) ou [pwa-asset-generator](https://github.com/onderceylan/pwa-asset-generator):

```bash
npx pwa-asset-generator logo.svg public/icons
```

### Opção 2: Figma/Photoshop

1. Crie um design quadrado (512x512)
2. Exporte nos tamanhos acima
3. Salve em `public/icons/`

### Opção 3: Placeholder Simples

Você pode usar um SVG temporário convertido para PNG.

## 📝 Especificações

- **Formato**: PNG
- **Fundo**: Pode ser transparente ou colorido
- **Design**: Simples e reconhecível em tamanhos pequenos
- **Cores**: Use as cores do tema (azul #0969da para manter consistência GitHub)

## 🖼️ Sugestão de Design

Para MeuApp:

- Ícone minimalista
- Letra "M" estilizada
- Ou um símbolo de checklist/dashboard
- Cores: Azul GitHub (#0969da) em fundo branco ou transparente

## 📂 Estrutura de Pastas

```
public/
├── icons/
│   ├── icon-72x72.png
│   ├── icon-96x96.png
│   ├── icon-128x128.png
│   ├── icon-144x144.png
│   ├── icon-152x152.png
│   ├── icon-192x192.png
│   ├── icon-384x384.png
│   └── icon-512x512.png
├── screenshots/
│   ├── dashboard.png (1280x720 - desktop)
│   └── mobile.png (750x1334 - mobile)
└── manifest.json
```

## ⚠️ Importante

Os ícones são referenciados no `manifest.json`. Certifique-se de que:

1. Os arquivos existem nos caminhos especificados
2. Os tamanhos correspondem aos declarados
3. São otimizados (use ImageOptim, TinyPNG, etc.)

## 🚀 Para Começar Rapidamente

Use este SVG temporário como base:

```svg
<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" fill="#0969da"/>
  <text x="50%" y="50%" font-size="300" fill="white" text-anchor="middle" dy=".3em" font-family="Arial, sans-serif" font-weight="bold">M</text>
</svg>
```

Salve como `logo.svg` e use uma ferramenta online para converter para PNG nos tamanhos necessários.

## 📸 Screenshots

Para App Store / Play Store (futuro):

1. **Desktop** (1280x720):

   - Capture o dashboard no navegador
   - Mostre vários módulos

2. **Mobile** (750x1334):
   - Capture no simulador iOS/DevTools mobile
   - Mostre a experiência mobile

Salve em `public/screenshots/`
