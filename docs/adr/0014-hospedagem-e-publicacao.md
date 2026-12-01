# ADR-0014 — Hospedagem e publicação no GitHub Pages

**Status:** Aceita · **Data:** 2026-11-30

## Contexto
Precisamos de hospedagem gratuita para um site estático (ADR-0001), com publicação simples.

## Decisão
- Repositório: https://github.com/kaio-souza/mapa-facil
- Publicação pelo GitHub Pages a partir do branch `main`, pasta raiz. Endereço: https://kaio-souza.github.io/mapa-facil/
- Arquivo `.nojekyll` na raiz para o GitHub servir os arquivos como estão, sem processar com Jekyll.
- Modelos podem ser abertos por link: `?modelo=<id>` (o parâmetro é removido da URL após carregar, para não sobrescrever o autosave ao recarregar).
- Todos os caminhos são relativos, para funcionar no subcaminho `/mapa-facil/`.

## Consequências
- ➕ Publicar = `git push`. HTTPS e CDN gratuitos.
- ➖ Não há etapa de verificação antes de publicar: o que está no `main` vai ao ar.
- 🔁 Evolução possível: GitHub Actions com testes antes do deploy.
