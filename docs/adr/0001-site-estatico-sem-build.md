# ADR-0001 — Site estático, JavaScript puro, sem build

**Status:** Aceita · **Data:** 2026-11-30

## Contexto
O app precisa rodar no GitHub Pages, que só serve arquivos estáticos. Quem mantém o projeto deve conseguir editar e publicar sem ferramentas extras.

## Decisão
HTML + CSS + JavaScript puro (sem React, sem bundler, sem npm). Única dependência externa: Google Fonts. O app abre até por `file://`, sem servidor.

## Consequências
- ➕ Publicar = subir os arquivos. Nada a instalar, nada a quebrar com atualizações.
- ➕ Carrega rápido; código pequeno e legível.
- ➖ Sem componentes/reatividade: a interface é re-renderizada manualmente (`render()`).
- ➖ Se o código crescer muito, pode valer migrar para um framework (nova ADR).
