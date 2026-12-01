# Escopo — Mapa Fácil

## Visão
Editor de mapas mentais no navegador, hospedado no GitHub Pages, simples o bastante para um leigo: escolher um modelo pronto, trocar os textos, ajustar cores e salvar em PDF ou imprimir. Um "Canva" focado só em mapas mentais.

## Links
- Aplicação: https://kaio-souza.github.io/mapa-facil/
- Repositório: https://github.com/kaio-souza/mapa-facil

## Público
Estudantes, professores e qualquer pessoa sem experiência com ferramentas de design que quer montar resumos visuais (como os exemplos da pasta `exemplos/`).

## Objetivos do MVP (entregue)
| # | Funcionalidade | Status |
|---|---|---|
| 1 | Galeria de modelos com miniatura (7 modelos: Resumo colorido, Lilás minimalista, Nuvens criativas, Mapa de estudo, Árvore de tópicos, Clássico radial, Em branco) | ✅ |
| 2 | Edição de texto no próprio bloco (duplo clique) | ✅ |
| 3 | Mover blocos (arrastar / setas do teclado) e mudar largura | ✅ |
| 4 | Criar ramo, tópico solto, duplicar, excluir | ✅ |
| 5 | Cores (paleta + cor livre), 8 formatos de bloco, fonte, tamanho de texto | ✅ |
| 6 | Setas curvas automáticas entre blocos; religar ou remover ligação | ✅ |
| 7 | Figurinhas (emojis) | ✅ |
| 8 | Página: fundo, orientação (deitada/em pé), fonte padrão, cor e espessura das setas | ✅ |
| 9 | Desfazer/refazer, zoom, ajustar à tela | ✅ |
| 10 | Salvamento automático no navegador + salvar/abrir arquivo `.json` | ✅ |
| 11 | Imprimir / salvar PDF em A4 com ajuste automático de escala | ✅ |
| 12 | Abrir modelo por link (`?modelo=id`) | ✅ |

## Fora do escopo do MVP (próximos passos possíveis)
- Inserir imagens próprias (upload) e biblioteca de ilustrações.
- Vários mapas guardados dentro do app ("Meus mapas").
- Exportar PNG/SVG.
- Seleção múltipla, alinhamento automático, guias de encaixe.
- Formatação rica dentro do texto (negrito parcial, listas automáticas).
- Colaboração em tempo real, contas de usuário, backend.
- Interface em outros idiomas.
- Uso otimizado em celular (funciona, mas o foco é computador).

## Restrições
- 100% estático (HTML/CSS/JS), sem build e sem servidor — requisito do GitHub Pages.
- Sem dependências de JavaScript externas; apenas Google Fonts.
- Interface em português e linguagem para leigos.

## Lacunas conhecidas
- **Testes:** não há testes automatizados. A verificação do MVP foi manual, com capturas de tela de cada modelo e geração de PDF no Chrome em modo headless. Recomendado: testes ponta a ponta (ex.: Playwright) rodando no GitHub Actions antes do deploy (ver ADR-0014).
- **Acessibilidade:** os blocos não têm papéis/rótulos ARIA, o mapa não é navegável por leitor de tela e nem todas as ações são possíveis só pelo teclado (é preciso o mouse para selecionar um bloco). Contraste depende das cores escolhidas pelo usuário.

## Critérios de aceite do MVP
1. Um usuário leigo consegue, sem instruções, escolher um modelo, trocar todos os textos e gerar um PDF em menos de 10 minutos.
2. Ao fechar e reabrir o navegador, o mapa continua lá.
3. O PDF sai em uma única página A4 com o mapa inteiro.

## Estrutura de arquivos
| Arquivo | Papel |
|---|---|
| `index.html` | Estrutura da página (barra, área de desenho, painel, modal) |
| `style.css` | Visual da interface, formatos dos blocos, regras de impressão |
| `templates.js` | Paleta, fontes e definição dos modelos |
| `app.js` | Estado, renderização, interação, desfazer, salvar, imprimir |
| `docs/` | Escopo e ADRs |

## Modelo de dados
```json
{
  "page": {"w": 1400, "h": 800, "bg": "grid", "font": "Nunito", "edge": "node", "edgeWidth": 3},
  "nodes": [
    {"id": "c", "x": 500, "y": 300, "w": 260, "title": "Ideia", "text": "…",
     "color": "#8b5cf6", "shape": "solid", "parent": null, "fs": 1, "font": "Fredoka"}
  ]
}
```
- `parent` define a seta (do pai para o filho). `edge: "node"` usa a cor do bloco filho.
- `shape`: `card | soft | solid | cloud | tag | marker | circle | plain | sticker`.
