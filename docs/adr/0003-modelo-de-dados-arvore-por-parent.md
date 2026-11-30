# ADR-0003 — Dados como lista de nós com `parent`

**Status:** Aceita · **Data:** 2026-11-30

## Contexto
Mapas mentais são árvores, mas os exemplos também têm elementos soltos (títulos, rodapés, figurinhas) e posições livres.

## Decisão
O documento é `{page, nodes[]}`. Cada nó guarda posição absoluta (`x, y, w`) e um `parent` opcional; a seta vai do pai para o filho. Não há layout automático: a posição é sempre a que o usuário escolheu. O religamento verifica ciclos.

## Consequências
- ➕ Simples de serializar, de editar à mão e de criar modelos.
- ➕ Permite nós soltos e posicionamento livre como no Canva.
- ➖ Cada nó tem no máximo um pai (sem setas múltiplas/cruzadas).
- ➖ Sem reorganização automática ao adicionar ramos (posição inicial é heurística).
