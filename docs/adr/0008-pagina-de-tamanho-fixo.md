# ADR-0008 — Folha de tamanho fixo em vez de tela infinita

**Status:** Aceita · **Data:** 2026-11-30

## Contexto
O resultado final é uma folha impressa/PDF. Telas infinitas confundem leigos e dificultam prever o que sai na impressão.

## Decisão
Cada documento tem uma folha com tamanho fixo (`page.w × page.h`, ex.: 1400×800 deitada ou 900×1270 em pé), com proporção próxima de A4. O usuário alterna orientação pelo painel; o zoom é só visual.

## Consequências
- ➕ "O que você vê é o que imprime" (WYSIWYG).
- ➕ O botão "Ajustar" sempre mostra o mapa inteiro.
- ➖ Mapas muito grandes ficam apertados; blocos fora da folha são cortados na impressão.
