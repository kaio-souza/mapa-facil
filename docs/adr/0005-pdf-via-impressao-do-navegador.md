# ADR-0005 — PDF pela impressão do navegador

**Status:** Aceita · **Data:** 2026-11-30

## Contexto
O usuário quer PDF ou impressão. Alternativas: bibliotecas (jsPDF + html2canvas) ou a impressão nativa.

## Decisão
Usar `window.print()` com CSS `@media print`: esconde a interface e aplica `@page { size: A4 landscape|portrait }` com escala calculada para caber a folha inteira em uma página. O estilo é recalculado a cada renderização, então `Ctrl+P` também funciona.

## Consequências
- ➕ PDF vetorial (texto selecionável, nítido), sem dependências.
- ➕ Mesmo caminho serve para imprimir e salvar PDF.
- ➖ O usuário precisa escolher "Salvar como PDF" na janela de impressão.
- ➖ Pode haver pequenas diferenças entre navegadores; requer `print-color-adjust: exact` para manter cores de fundo.
