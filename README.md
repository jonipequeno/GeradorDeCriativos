# Gerador de Criativos de Anúncio

Projeto em **React + TypeScript + Vite** para criar criativos de anúncio a partir de uma imagem da internet.

## O que este projeto faz

- Cola uma URL de imagem externa
- Personaliza marca, headline, descrição, CTA e preço
- Alterna entre 4 templates visuais
- Gera 3 formatos de peça
  - 1080x1080
  - 1080x1350
  - 1200x628
- Faz exportação do criativo em **SVG**
- Mostra variações prontas para testes visuais

## Estrutura

```bash
src/
├─ components/
│  ├─ creative/
│  ├─ form/
│  └─ layout/
├─ data/
├─ hooks/
├─ lib/
├─ styles/
└─ types/
```

## Como rodar

```bash
npm install
npm run dev
```

## Como gerar build

```bash
npm run build
npm run preview
```

## Observações importantes

A exportação em SVG funciona bem como base visual para edição e adaptação.

Como o projeto usa imagens externas por URL, alguns servidores podem bloquear carregamento dependendo de políticas de CORS ou hotlink. Nesses casos, troque a URL da imagem ou faça upload da imagem para um host que permita exibição pública.

## Próximas melhorias sugeridas

- Upload local de imagem
- Exportação PNG/JPG
- Biblioteca de templates
- Geração automática de copy com IA
- Cadastro e salvamento de criativos
- Integração com links de afiliado
