# ADR-0002 — Blocos em HTML (DOM) e setas em SVG

**Status:** Aceita · **Data:** 2026-11-30

## Contexto
Os blocos têm texto com quebra de linha automática, fontes variadas e estilos (bordas, nuvens, marca-texto). As setas precisam ligar blocos de altura variável. Alternativas: Canvas 2D, SVG puro, ou DOM + SVG.

## Decisão
Cada bloco é uma `div` posicionada absolutamente; o texto é editado com `contenteditable`. As setas são desenhadas numa camada `<svg>` por baixo, calculadas a partir do tamanho real dos blocos (`offsetWidth/Height`), como curvas quadráticas com ponta desenhada manualmente (sem `marker`, por compatibilidade de cor).

## Consequências
- ➕ Texto quebra sozinho, edição nativa, acessível e com boa qualidade na impressão (vetorial).
- ➕ Formatos novos = só CSS.
- ➖ As setas dependem da medição do DOM, então são redesenhadas após cada mudança (barato para dezenas de blocos).
- ➖ `color-mix()` exige navegadores de 2023+.
