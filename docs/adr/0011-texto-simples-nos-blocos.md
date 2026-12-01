# ADR-0011 — Texto simples nos blocos

**Status:** Aceita · **Data:** 2026-11-30

## Contexto
Edição rica (negrito parcial, listas) exige guardar HTML, sanitizar conteúdo colado e uma barra de formatação — complexidade alta para leigos e para o MVP.

## Decisão
Cada bloco tem dois campos de **texto puro**: `title` e `text`, editados com `contenteditable` e lidos via `innerText`. Quebras de linha são preservadas (`white-space: pre-wrap`). Marcadores "•" são caracteres digitados. Estilo (negrito, cor, tamanho) vale para o campo inteiro.

## Consequências
- ➕ Sem risco de HTML malicioso no arquivo `.json`; colar de outros sites não traz formatação estranha.
- ➕ Formato de dados simples (ADR-0003).
- ➖ Não dá para destacar só uma palavra (como "**Actina e miosina:**" nos exemplos).
- 🔁 Evolução possível: marcação leve (ex.: `**negrito**`) convertida na renderização.
