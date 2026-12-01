# ADR-0012 — Figurinhas são emojis

**Status:** Aceita · **Data:** 2026-11-30

## Contexto
Os exemplos têm ilustrações (músculo, coração, lâmpada, alvo). Upload de imagens exige armazenamento (localStorage é limitado) e uma biblioteca própria exige produção de arte.

## Decisão
Figurinhas são nós com `shape: "sticker"` cujo título é um emoji, escolhido num seletor de ~40 opções. Podem ser redimensionadas pelo tamanho do texto.

## Consequências
- ➕ Zero peso, zero direitos autorais, funciona offline.
- ➖ O desenho do emoji depende do sistema (Windows, macOS, Android, Linux): o mesmo arquivo pode imprimir diferente em cada computador.
- ➖ Sem imagens próprias (fora do escopo do MVP).
