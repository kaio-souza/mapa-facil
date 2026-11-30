# ADR-0006 — Modelos definidos em código (`templates.js`)

**Status:** Aceita · **Data:** 2026-11-30

## Contexto
Os modelos reproduzem estilos dos exemplos (cartões, nuvens, marca-texto). Alguns se beneficiam de geração (ex.: radial com N tópicos distribuídos).

## Decisão
Cada modelo é um objeto em `TEMPLATES` com `page` e uma função `nodes()` que retorna os nós. As miniaturas da galeria são o próprio modelo renderizado em escala reduzida — não há imagens separadas.

## Consequências
- ➕ Adicionar modelo = copiar um bloco; miniatura sempre fiel.
- ➕ Layouts podem ser calculados (laços, trigonometria).
- ➖ Criar modelos exige editar JS (não há "salvar como modelo" na interface — candidato a evolução, usando o mesmo JSON da ADR-0004).
