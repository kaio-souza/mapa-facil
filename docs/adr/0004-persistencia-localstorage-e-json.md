# ADR-0004 — Persistência em localStorage + arquivo JSON

**Status:** Aceita · **Data:** 2026-11-30

## Contexto
Sem backend (ADR-0001), mas o usuário não pode perder o trabalho.

## Decisão
- Salvamento automático do documento atual em `localStorage` (chave `mapafacil.doc.v1`) a cada alteração.
- Botões **Salvar** (baixa `*.mapa.json`) e **Abrir** (carrega o arquivo) para guardar e compartilhar.

## Consequências
- ➕ Funciona offline, sem conta, sem custo, e os dados ficam com o usuário.
- ➖ Apenas um mapa "em andamento" por navegador; limpar dados do navegador apaga o autosave.
- ➖ O formato tem versão no nome da chave; mudanças incompatíveis precisarão de migração.
