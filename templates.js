// Modelos de mapas mentais. Cada nó: {id,x,y,w,title,text,color,shape,parent,font,fs}
const PALETTE = ['#f25c8a','#ff8a3d','#ffc83d','#7ccf5a','#2fbf9b','#3fb6e8','#4a7cf0','#8b5cf6','#c06ad8','#e0484f','#8d6e63','#4b5563'];
const FONTS = [
  {id:'Nunito', label:'Arredondada'},
  {id:'Fredoka', label:'Divertida'},
  {id:'Patrick Hand', label:'Escrita à mão'},
  {id:'Caveat', label:'Caneta'},
  {id:'Bebas Neue', label:'TÍTULO FORTE'},
];

function N(id, x, y, w, title, text, color, shape, parent, extra) {
  return Object.assign({id, x, y, w, title, text: text || '', color, shape, parent: parent || null}, extra || {});
}

const LOREM = 'Escreva aqui uma ideia curta\nsobre este tópico.';

const TEMPLATES = [
  {
    id: 'resumo', name: 'Resumo colorido', desc: 'Cartões com títulos coloridos ao redor de uma ideia central. Ótimo para estudo.',
    page: {w: 900, h: 1270, bg: 'cream', font: 'Fredoka', edge: 'node', edgeWidth: 3},
    nodes: () => [
      N('t', 220, 28, 460, 'TECIDO MUSCULAR', 'Mapa 1 • Bases e contração', '#f25c8a', 'soft', null, {fs: 1.7}),
      N('c', 340, 500, 220, 'Contração gera força e movimento', '', '#4a7cf0', 'circle', null, {fs: 1.15}),
      N('a', 30, 170, 390, 'Características', '• Origem mesodérmica.\n• Células alongadas = fibras musculares.\n• Especializadas em contração.', '#ff8a3d', 'card', 'c', {fs: 1.25}),
      N('b', 480, 170, 390, 'Funções', '• Movimentar o corpo.\n• Bombear sangue.\n• Movimentar conteúdos dos órgãos.\n• Regular o calibre dos vasos.', '#7ccf5a', 'card', 'c', {fs: 1.25}),
      N('d', 30, 470, 270, 'Três tipos', '• Esquelético: estriado e voluntário.\n• Cardíaco: estriado e involuntário.\n• Liso: sem estrias e involuntário.', '#3fb6e8', 'card', 'c', {fs: 1.2}),
      N('e', 600, 470, 270, 'Energia e oxigênio', '• ATP: fornece energia para a contração.\n• Mioglobina: reserva de oxigênio.\n• Vascularização: nutrientes.', '#8b5cf6', 'card', 'c', {fs: 1.2}),
      N('f', 30, 820, 400, 'Proteínas', '• Actina e miosina interagem para gerar força.\n• Troponina e tropomiosina regulam a interação.', '#e0484f', 'card', 'c', {fs: 1.25}),
      N('g', 470, 820, 400, 'Sarcômero', '• Unidade contrátil dos músculos estriados.\n• Na contração, a actina desliza e o sarcômero encurta.', '#2fbf9b', 'card', 'c', {fs: 1.25}),
      N('s1', 90, 1050, 80, '💪', '', '#ffc83d', 'sticker', null),
      N('s2', 730, 1050, 80, '❤️', '', '#ffc83d', 'sticker', null),
      N('ft', 60, 1170, 780, 'FIXE: ATP fornece energia • actina e miosina geram força', '', '#ffc83d', 'soft', null, {fs: 1.4}),
    ]
  },
  {
    id: 'lilas', name: 'Lilás minimalista', desc: 'Título grande destacado, tópicos com marcação e setas cinza.',
    page: {w: 1400, h: 800, bg: 'grid', font: 'Patrick Hand', edge: '#9aa0ad', edgeWidth: 5},
    nodes: () => {
      const c = '#b48cf2';
      const items = [
        ['POPULAÇÃO', 410, 40], ['RELEVO', 790, 40], ['LOCALIZAÇÃO', 60, 140], ['AMEAÇAS', 1060, 140],
        ['CURIOSIDADE', 60, 330], ['HIDROGRAFIA', 1060, 330], ['VEGETAÇÃO', 60, 520], ['FAUNA', 1060, 520],
        ['CLIMA', 410, 600], ['SOLO', 790, 600],
      ];
      return [
        N('c', 470, 280, 460, 'BIOMAS DO BRASIL', '', c, 'tag', null, {fs: 2.3}),
        N('c2', 470, 360, 460, 'CERRADO', '', c, 'marker', null, {fs: 5.5}),
        ...items.map(([t, x, y], i) => N('i' + i, x, y, 290, t, 'Escreva aqui um texto curto explicando este tópico em duas ou três linhas.', c, 'tag', 'c2', {fs: 1.25})),
      ];
    }
  },
  {
    id: 'nuvens', name: 'Nuvens criativas', desc: 'Ideias em nuvens coloridas com ideias secundárias ao lado.',
    page: {w: 1400, h: 820, bg: 'grid', font: 'Patrick Hand', edge: '#222', edgeWidth: 2.5},
    nodes: () => [
      N('c', 520, 330, 360, 'MIND MAP', 'Mapa para organizar conceitos e ideias do projeto.', '#ffc83d', 'marker', null, {fs: 2.4}),
      N('a', 330, 70, 250, 'Ideia legal', LOREM, '#ff8a3d', 'cloud', 'c'),
      N('b', 600, 20, 250, 'Ideia simples', LOREM, '#f25c8a', 'cloud', 'c'),
      N('d', 880, 70, 250, 'Ideia nova', LOREM, '#4a7cf0', 'cloud', 'c'),
      N('e', 140, 300, 250, 'Ideia importante', LOREM, '#a874e0', 'cloud', 'c'),
      N('f', 1010, 300, 250, 'Boa ideia', LOREM, '#3fb6e8', 'cloud', 'c'),
      N('g', 330, 540, 250, 'Ideia excelente', LOREM, '#e0484f', 'cloud', 'c'),
      N('h', 600, 590, 250, 'Ideia original', LOREM, '#ffe066', 'cloud', 'c'),
      N('i', 880, 540, 250, 'Ideia relevante', LOREM, '#7ccf5a', 'cloud', 'c'),
      N('a1', 30, 30, 260, 'Ideia secundária', 'Detalhe ou exemplo.', '#ffa94d', 'solid', 'a', {lightText: true}),
      N('d1', 1150, 30, 220, 'Ideia secundária', 'Detalhe ou exemplo.', '#4dabf7', 'solid', 'd'),
      N('g1', 30, 600, 260, 'Ideia secundária', 'Detalhe ou exemplo.', '#e8686e', 'solid', 'g'),
      N('i1', 1150, 600, 220, 'Ideia secundária', 'Detalhe ou exemplo.', '#82c96a', 'solid', 'i'),
      N('s1', 40, 310, 80, '🎯', '', '#000', 'sticker', null),
      N('s2', 1290, 310, 80, '💡', '', '#000', 'sticker', null),
    ]
  },
  {
    id: 'estudo', name: 'Mapa de estudo', desc: 'Muitos blocos pastéis com bastante texto, estilo caderno.',
    page: {w: 1400, h: 960, bg: 'white', font: 'Nunito', edge: 'node', edgeWidth: 2},
    nodes: () => {
      const t = 'Conceito principal\n• Ponto importante\n• Outro detalhe\n• Exemplo prático';
      const L = [
        ['Composição', 30, 30, '#f25c8a'], ['Funções', 30, 330, '#ff8a3d'], ['Plasma', 30, 620, '#ffc83d'],
        ['Hematopoese', 380, 30, '#8b5cf6'], ['Hemácias', 380, 720, '#e0484f'],
        ['Medula óssea', 1050, 30, '#3fb6e8'], ['Leucócitos', 1050, 330, '#2fbf9b'], ['Plaquetas', 1050, 620, '#7ccf5a'],
        ['Hemostasia', 730, 720, '#4a7cf0'], ['Tipos sanguíneos', 730, 30, '#c06ad8'],
      ];
      return [
        N('c', 520, 400, 360, 'SANGUE', 'Tecido conjuntivo especializado em transporte', '#e0484f', 'marker', null, {fs: 2.6}),
        ...L.map(([ti, x, y, col], i) => N('n' + i, x, y, 300, ti, t, col, i % 2 ? 'card' : 'soft', 'c', {fs: 1.15})),
        N('s1', 1200, 800, 80, '🩸', '', '#000', 'sticker', null),
      ];
    }
  },
  {
    id: 'arvore', name: 'Árvore de tópicos', desc: 'Ideia à esquerda e ramos organizados à direita.',
    page: {w: 1400, h: 800, bg: 'dots', font: 'Fredoka', edge: 'node', edgeWidth: 3},
    nodes: () => {
      const cols = ['#f25c8a', '#ff8a3d', '#2fbf9b', '#4a7cf0'];
      const out = [N('c', 40, 320, 280, 'Tema central', 'Escreva o assunto principal', '#8b5cf6', 'solid', null, {fs: 1.4})];
      cols.forEach((col, i) => {
        const y = 40 + i * 190;
        out.push(N('b' + i, 430, y + 40, 240, 'Ramo ' + (i + 1), '', col, 'solid', 'c', {fs: 1.1}));
        out.push(N('b' + i + 'a', 780, y, 260, 'Detalhe', 'Explique em poucas palavras', col, 'soft', 'b' + i));
        out.push(N('b' + i + 'b', 1080, y + 60, 260, 'Detalhe', 'Explique em poucas palavras', col, 'soft', 'b' + i));
      });
      return out;
    }
  },
  {
    id: 'radial', name: 'Clássico radial', desc: 'Círculo no meio e ramos coloridos em volta. Simples e direto.',
    page: {w: 1400, h: 820, bg: 'white', font: 'Nunito', edge: 'node', edgeWidth: 4},
    nodes: () => {
      const out = [N('c', 590, 300, 220, 'Ideia central', '', '#4a7cf0', 'circle', null, {fs: 1.4})];
      const n = 8, cx = 700, cy = 410;
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + i * 2 * Math.PI / n;
        const x = cx + Math.cos(a) * 470 - 110, y = cy + Math.sin(a) * 300 - 40;
        out.push(N('r' + i, Math.round(x), Math.round(y), 220, 'Tópico ' + (i + 1), 'Texto de apoio', PALETTE[i], 'soft', 'c'));
      }
      return out;
    }
  },
  {
    id: 'branco', name: 'Em branco', desc: 'Comece do zero com só a ideia central.',
    page: {w: 1400, h: 820, bg: 'white', font: 'Nunito', edge: 'node', edgeWidth: 3},
    nodes: () => [N('c', 560, 360, 280, 'Ideia central', 'Clique duas vezes para editar', '#8b5cf6', 'solid', null, {fs: 1.4})]
  },
];
