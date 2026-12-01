# ADR-0013 — Uso em celular e toque

**Status:** Aceita · **Data:** 2026-11-30

## Contexto
O público pode abrir o link no celular, mas montar um mapa com bastante texto é uma tarefa de tela grande.

## Decisão
O foco é **computador**. Para não excluir o toque: interação por Pointer Events (`touch-action: none` nos blocos), arrastar funciona com o dedo, e abaixo de 800px o painel vira uma gaveta inferior.

## Consequências
- ➕ Celular serve para ajustes rápidos e visualização.
- ➖ Sem zoom por pinça, sem menu de toque longo; duplo toque para editar pode conflitar com o zoom do navegador.
- ➖ Barra superior quebra em várias linhas em telas pequenas.
