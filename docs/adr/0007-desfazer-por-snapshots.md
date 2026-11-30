# ADR-0007 — Desfazer/refazer por snapshots do documento

**Status:** Aceita · **Data:** 2026-11-30

## Contexto
Leigos erram com frequência; desfazer é essencial. Alternativas: padrão Command (operações reversíveis) ou cópias do estado.

## Decisão
Antes de cada alteração guarda-se o documento inteiro serializado (`JSON.stringify`) numa pilha de até 100 estados. Arrastar gera um único snapshot ao soltar; uma sessão de edição de texto gera um snapshot ao começar.

## Consequências
- ➕ Implementação trivial e à prova de erros: qualquer nova ação ganha desfazer de graça.
- ➖ Uso de memória proporcional ao tamanho do documento × 100 — irrelevante para mapas de dezenas de blocos.
