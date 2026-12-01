# ADR-0009 — Fontes carregadas do Google Fonts

**Status:** Aceita · **Data:** 2026-11-30

## Contexto
Os modelos dependem de fontes com personalidade (Fredoka, Patrick Hand, Caveat, Bebas Neue, Nunito) para lembrar os exemplos feitos à mão.

## Decisão
Carregar as fontes pelo Google Fonts (`fonts.googleapis.com`) no `index.html`, com `display=swap`. Após o carregamento (`document.fonts.ready`) o mapa é re-renderizado para recalcular as setas.

## Consequências
- ➕ Zero arquivos de fonte no repositório; cache compartilhado entre sites.
- ➖ Sem internet (ou abrindo por `file://` offline) o navegador usa uma fonte substituta e o PDF muda de aparência.
- ➖ O navegador do usuário faz requisições ao Google.
- 🔁 Alternativa futura: hospedar os `.woff2` no próprio repositório (nova ADR).
