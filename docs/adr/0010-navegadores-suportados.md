# ADR-0010 — Navegadores suportados

**Status:** Aceita · **Data:** 2026-11-30

## Contexto
O CSS usa `color-mix()` (cores claras derivadas da cor do bloco), `aspect-ratio`, `box-decoration-break` e regex Unicode (`\p{…}`). Esses recursos não existem em navegadores antigos.

## Decisão
Suportar apenas navegadores atuais ("evergreen"): Chrome/Edge 111+, Firefox 113+, Safari 16.2+ (todos de 2023 em diante). Não há polyfills nem fallback.

## Consequências
- ➕ Código menor; cores derivadas automaticamente de uma única cor.
- ➖ Em navegadores mais antigos as cores claras e bordas somem ou ficam erradas.
- O PDF/impressão foi verificado no Chrome; outros navegadores podem ter pequenas diferenças (ver ADR-0005).
