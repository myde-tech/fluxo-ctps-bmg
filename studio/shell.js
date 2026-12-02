const frame = document.getElementById('frame');
const nav = document.getElementById('nav');
const tweaksBtn = document.getElementById('tweaks');
const zoomWrap = document.getElementById('zoomwrap');
const newTab = document.getElementById('newtab');
const copiarBtn = document.getElementById('copiar');
const comentarBtn = document.getElementById('comentar');
const resolvidosBtn = document.getElementById('rv-resolvidos');
const exportarBtn = document.getElementById('rv-exportar');
const listaEl = document.getElementById('rv-lista');
const listaRolo = document.getElementById('rv-lista-rolo');
const entrarBtn = document.getElementById('rv-entrar');
const ctxLink = document.getElementById('ctxlink');
const busca = document.getElementById('q');
const BASE = location.pathname.replace(/[^/]*$/, '');
const url = p => encodeURI(BASE + String(p).replace(/^\//, ''));
const PRODUTO_FILTRO = new URLSearchParams(location.search).get('produto');
const TIPO_FILTRO = new URLSearchParams(location.search).get('tipo');
const soTipo = v => !TIPO_FILTRO || (v.tipo || 'prototipo') === TIPO_FILTRO;
const FECHADA = TIPO_FILTRO ? 'fechada:' + TIPO_FILTRO + ':' : 'fechada:';
const MARCA = TIPO_FILTRO === 'canvas' ? 'Canvia' : 'canvia';
const VERSAO = Date.now().toString(36);
const fresco = p => url(p) + '?v=' + VERSAO;
let catalogo = null;
let temasVisiveis = [];
let atual = null;
let produtoFiltrado = null;
let tweaksOpen = true;
const ABERTAS = '__shell_pastas__';
const SIDEBAR_LS = '__shell_sidebar__';
const ULTIMA_LS = 'canvia:studio:ultima';
const TEMA_LS = 'canvia:tema';
const ico = n => `<svg class="ico" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const SO_NO_DEV = 'Canvas novo só pelo npm run dev: ele mora num arquivo do repo.';
let podeEscrever = false;
fetch(BASE + '__studio/escreve').then(r => {
  podeEscrever = r.ok;
}).catch(() => {});
const pedidosDeCena = new Map();
const prancheta = {
  url(t) {
    const tema = document.documentElement.dataset.tema;
    let u = url('/studio/canvas.html') + '?id=' + encodeURIComponent(t.id) + '&tema=' + tema + '&v=' + VERSAO;
    if (t.arquivo) u += '&arquivo=' + encodeURIComponent(url(t.arquivo));
    return u;
  },
  tema() {
    if (!emWireframe()) return;
    const tema = document.documentElement.dataset.tema;
    frame.style.colorScheme = tema === 'escuro' ? 'dark' : 'light';
    frame.contentWindow?.postMessage({
      type: '__prancheta_tema',
      tema
    }, '*');
  },
  exportar(nome) {
    frame.contentWindow?.postMessage({
      type: '__prancheta_exportar',
      nome
    }, '*');
  },
  ehCanvas(j) {
    return !!j && typeof j.versao === 'number' && Array.isArray(j.elementos);
  },
  area() {
    if (!emWireframe()) return;
    const semUi = document.body.classList.contains('sem-ui');
    const esq = semUi ? 8 : document.getElementById('lateral').getBoundingClientRect().right + 8;
    frame.contentWindow?.postMessage({
      type: '__prancheta_area',
      esq,
      topo: semUi ? 8 : 64
    }, '*');
  },
  lerCena() {
    return new Promise((ok, no) => {
      const pedido = Math.random().toString(36).slice(2);
      pedidosDeCena.set(pedido, ok);
      frame.contentWindow?.postMessage({
        type: '__prancheta_ler',
        pedido
      }, '*');
      setTimeout(() => {
        if (pedidosDeCena.delete(pedido)) no(new Error('o canvas não respondeu'));
      }, 4000);
    });
  },
  async criarNoRepo(produto, chave, rotulo, dados, nome, stack = null) {
    const r = await fetch(BASE + '__studio/canvas', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        produto,
        tema: chave,
        nome,
        versao: rotulo,
        dados: dados || null,
        stack
      })
    });
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).erro || 'HTTP ' + r.status);
    const entrada = await r.json();
    await recarregarCatalogo();
    location.hash = '#' + entrada.id;
    return entrada;
  }
};
async function recarregarCatalogo() {
  const c = await (await fetch(BASE + 'catalog.json?v=' + Date.now().toString(36))).json();
  catalogo = c;
  montar(busca.value);
}
window.addEventListener('message', e => {
  const t = e?.data?.type;
  if (t === '__prancheta_ui') {
    document.body.classList.toggle('sem-ui', !!e.data.semUi);
    prancheta.area();
  }
  if (t === '__prancheta_cena') {
    const ok = pedidosDeCena.get(e.data.pedido);
    pedidosDeCena.delete(e.data.pedido);
    ok?.(e.data.dados);
    return;
  }
  if (t !== '__prancheta_pronta') return;
  prancheta.area();
  frame.contentWindow?.focus();
});
document.addEventListener('pointerup', () => {
  if (!emWireframe()) return;
  setTimeout(() => {
    const a = document.activeElement;
    if (!/^(INPUT|TEXTAREA)$/.test(a?.tagName) && menuVersao.hidden) frame.contentWindow?.focus();
  }, 0);
});
function lerJSON(chave, padrao) {
  try {
    return JSON.parse(localStorage.getItem(chave)) ?? padrao;
  } catch {
    return padrao;
  }
}
function gravarJSON(chave, valor) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
    return true;
  } catch {
    return false;
  }
}
let abertas = new Set(lerJSON(ABERTAS, []));
let ultimas = lerJSON(ULTIMA_LS, {});
const chaveTema = t => t.tema || t.id;
const semSufixo = (t, p) => t.titulo.split(' · ' + p.nome).join('').trim();
function temasDe(p) {
  const mapa = new Map();
  for (const t of p.telas) {
    const k = chaveTema(t);
    if (!mapa.has(k)) {
      mapa.set(k, {
        chave: k,
        nome: t.tema || semSufixo(t, p),
        grupo: t.grupo || null,
        produto: p,
        versoes: []
      });
    }
    mapa.get(k).versoes.push(t);
  }
  return [...mapa.values()];
}
function produtoDe(t) {
  return catalogo.produtos.find(p => p.telas.includes(t));
}
function temaDe(t) {
  const p = produtoDe(t);
  return p ? temasDe(p).find(x => x.chave === chaveTema(t)) : null;
}
function versaoDeAbertura(tema) {
  const id = ultimas[tema.produto.id + ':' + tema.chave];
  return tema.versoes.find(v => v.id === id) || tema.versoes[0];
}
const rotuloVersao = t => t.versao || 'Original';
function montar(filtro = '') {
  const f = filtro.trim().toLowerCase();
  nav.textContent = '';
  temasVisiveis = [];
  let achou = 0;
  for (const p of catalogo.produtos) {
    if (produtoFiltrado && p !== produtoFiltrado) continue;
    const temas = temasDe(p).map(t => TIPO_FILTRO ? {
      ...t,
      versoes: t.versoes.filter(soTipo)
    } : t).filter(t => t.versoes.length).filter(t => !f || (p.nome + ' ' + t.nome + ' ' + (t.grupo || '') + ' ' + t.versoes.map(v => v.titulo + ' ' + rotuloVersao(v)).join(' ')).toLowerCase().includes(f));
    const analises = TIPO_FILTRO ? [] : (p.analises || []).filter(a => !f || a.titulo.toLowerCase().includes(f));
    if (!temas.length && !analises.length) continue;
    achou += temas.length + analises.length;
    const aberto = f ? true : !abertas.has(FECHADA + p.id);
    const cab = document.createElement('div');
    cab.className = 'prod';
    cab.dataset.produto = p.id;
    const btn = document.createElement('button');
    btn.className = 'prod-btn';
    btn.title = p.nome;
    btn.setAttribute('aria-expanded', String(aberto));
    btn.innerHTML = ico('seta-baixo') + '<span class="prod-nome"></span><span class="prod-ini" aria-hidden="true"></span>';
    btn.querySelector('.prod-nome').textContent = p.nome;
    btn.querySelector('.prod-ini').textContent = p.nome.slice(0, 2);
    btn.onclick = () => {
      if (document.documentElement.dataset.lateral === 'rail') {
        abertas.delete(FECHADA + p.id);
        salvarAbertas();
        alternarLateral();
        montar(busca.value);
        return;
      }
      const k = FECHADA + p.id;
      abertas.has(k) ? abertas.delete(k) : abertas.add(k);
      salvarAbertas();
      montar(busca.value);
    };
    const novo = document.createElement('button');
    novo.className = 'ico-btn';
    novo.title = 'Novo tema em ' + p.nome;
    novo.setAttribute('aria-label', novo.title);
    novo.innerHTML = ico('mais');
    novo.onclick = () => pedirNovoTema(p, cab);
    cab.append(btn, novo);
    nav.appendChild(cab);
    if (!aberto) continue;
    let grupo = null;
    for (const tema of temas) {
      if (tema.grupo && tema.grupo !== grupo) {
        const g = document.createElement('div');
        g.className = 'grupo';
        g.textContent = tema.grupo;
        nav.appendChild(g);
      }
      grupo = tema.grupo;
      const r = document.createElement('button');
      r.className = 'tema';
      r.title = tema.nome;
      r.dataset.chave = tema.produto.id + ':' + tema.chave;
      r.innerHTML = '<span class="nome"></span>';
      r.querySelector('.nome').textContent = tema.nome;
      if (tema.versoes.length > 1) {
        const q = document.createElement('span');
        q.className = 'qtd';
        q.textContent = tema.versoes.length;
        q.title = tema.versoes.length + ' versões';
        r.appendChild(q);
      }
      r.onclick = () => {
        location.hash = '#' + versaoDeAbertura(tema).id;
      };
      nav.appendChild(r);
      temasVisiveis.push(tema);
    }
    if (analises.length) {
      const g = document.createElement('div');
      g.className = 'grupo';
      g.textContent = 'Análises';
      nav.appendChild(g);
      for (const a of analises) {
        const r = document.createElement('a');
        r.className = 'tema';
        r.href = a.url;
        r.target = '_blank';
        r.rel = 'noopener';
        r.title = a.titulo + ' (abre em outra aba)';
        r.innerHTML = '<span class="nome"></span>' + ico('fora');
        r.querySelector('.nome').textContent = a.titulo;
        nav.appendChild(r);
      }
    }
  }
  if (!achou) {
    const d = document.createElement('div');
    d.className = 'vazio';
    d.textContent = 'Nenhum tema com "' + filtro.trim() + '".';
    nav.appendChild(d);
  }
  marcarAtiva();
}
function salvarAbertas() {
  gravarJSON(ABERTAS, [...abertas]);
}
function marcarAtiva() {
  const tema = atual && catalogo ? temaDe(atual) : null;
  const chave = tema ? tema.produto.id + ':' + tema.chave : null;
  for (const r of nav.querySelectorAll('.tema[data-chave]')) {
    if (r.dataset.chave === chave) r.setAttribute('aria-current', 'true');else r.removeAttribute('aria-current');
  }
  for (const r of nav.querySelectorAll('.prod')) {
    r.classList.toggle('tem-ativa', !!tema && r.dataset.produto === tema.produto.id);
  }
}
const abasEl = document.getElementById('abas');
const temaNomeEl = document.getElementById('tema-nome');
function montarAbas() {
  const tema = temaDe(atual);
  if (!tema) return;
  temaNomeEl.textContent = tema.nome;
  temaNomeEl.title = atual.titulo;
  abasEl.textContent = '';
  if (tema.versoes.length < 2) return;
  for (const v of [...tema.versoes].reverse()) {
    const b = document.createElement('button');
    b.className = 'aba';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', String(v === atual));
    b.title = v.titulo;
    b.innerHTML = '<span class="rot"></span>';
    b.querySelector('.rot').textContent = rotuloVersao(v);
    b.onclick = () => {
      if (v !== atual) location.hash = '#' + v.id;
    };
    abasEl.appendChild(b);
  }
  abasEl.querySelector('[aria-selected="true"]')?.scrollIntoView({
    block: 'nearest',
    inline: 'nearest'
  });
}
function proximoRotulo(tema) {
  let maior = 0;
  for (const v of tema.versoes) {
    const m = /^v(\d+)/i.exec(v.versao || '');
    if (m) maior = Math.max(maior, Number(m[1]));
  }
  return 'v' + (Math.max(maior, tema.versoes.length) + 1);
}
async function novaVersao(origem = {}) {
  const tema = temaDe(atual);
  if (!podeEscrever) {
    avisar(SO_NO_DEV);
    return;
  }
  let stack = null;
  if (!origem.dados) {
    stack = await escolherStack(novaVersaoBtn.getBoundingClientRect());
    if (!stack) return;
  }
  prancheta.criarNoRepo(tema.produto.id, tema.chave, proximoRotulo(tema), origem.dados || null, tema.nome, stack).catch(e => avisar('Não consegui criar no repo: ' + e.message));
}
let stacksCache = null;
async function lerStacks() {
  stacksCache ||= fetch(BASE + 'studio/stacks.json?v=' + VERSAO).then(r => r.json()).then(j => j.stacks).catch(e => {
    stacksCache = null;
    throw e;
  });
  return stacksCache;
}
let resolverStack = null;
async function escolherStack(ancora) {
  let stacks;
  try {
    stacks = await lerStacks();
  } catch {
    avisar('Não consegui ler as stacks (studio/stacks.json).');
    return null;
  }
  return new Promise(ok => {
    resolverStack = ok;
    menuVersao.textContent = '';
    menuVersao.classList.add('menu-stack');
    const t = document.createElement('div');
    t.className = 'menu-titulo';
    t.textContent = 'Em qual stack vão ser as telas?';
    menuVersao.appendChild(t);
    for (const st of stacks) {
      const b = document.createElement('button');
      b.setAttribute('role', 'menuitem');
      b.innerHTML = '<span class="menu-2l"><b></b><small></small></span>';
      b.querySelector('b').textContent = st.nome;
      b.querySelector('small').textContent = st.desc;
      b.onclick = () => {
        const r = resolverStack;
        resolverStack = null;
        fecharMenu();
        r?.(st.id);
      };
      menuVersao.appendChild(b);
    }
    menuVersao.hidden = false;
    menuVersao.style.left = Math.max(8, Math.min(ancora.left, innerWidth - menuVersao.offsetWidth - 8)) + 'px';
    menuVersao.style.top = Math.min(ancora.bottom + 12, innerHeight - menuVersao.offsetHeight - 8) + 'px';
    menuVersao.querySelector('button').focus();
  });
}
function pedirNovoTema(p, cab) {
  if (nav.querySelector('.novo-tema')) return;
  const w = document.createElement('div');
  w.className = 'novo-tema';
  const i = document.createElement('input');
  i.placeholder = 'Nome do tema';
  i.setAttribute('aria-label', 'Nome do tema novo em ' + p.nome);
  w.appendChild(i);
  cab.after(w);
  i.focus();
  const fim = () => w.remove();
  i.onblur = fim;
  i.onkeydown = e => {
    e.stopPropagation();
    if (e.key === 'Escape') fim();
    if (e.key === 'Enter' && i.value.trim()) {
      const nome = i.value.trim();
      i.onblur = null;
      fim();
      abertas.delete(FECHADA + p.id);
      salvarAbertas();
      if (!podeEscrever) {
        avisar(SO_NO_DEV);
        return;
      }
      escolherStack(cab.getBoundingClientRect()).then(stack => {
        if (stack) prancheta.criarNoRepo(p.id, nome, 'v1', null, nome, stack).catch(e => avisar('Não consegui criar no repo: ' + e.message));
      });
    }
  };
}
const menuVersao = document.getElementById('menu-versao');
const novaVersaoBtn = document.getElementById('nova-versao');
const importarInput = document.getElementById('importar');
function fecharMenu() {
  menuVersao.hidden = true;
  menuVersao.classList.remove('menu-stack');
  const r = resolverStack;
  resolverStack = null;
  r?.(null);
}
function abrirMenu() {
  const itens = [['ret', 'Canvas em branco', () => novaVersao()]];
  if (atual?.tipo === 'canvas' && podeEscrever) {
    itens.push(['blocos', 'Duplicar esta versão', async () => {
      try {
        const d = await prancheta.lerCena();
        novaVersao({
          dados: {
            ...d,
            comentarios: []
          }
        });
      } catch (e) {
        avisar('Não consegui ler o canvas: ' + e.message);
      }
    }]);
  }
  itens.push(['subir', 'Importar arquivo .json', () => importarInput.click()]);
  menuVersao.textContent = '';
  for (const [icone, rotulo, acao] of itens) {
    const b = document.createElement('button');
    b.setAttribute('role', 'menuitem');
    b.innerHTML = ico(icone) + '<span></span>';
    b.querySelector('span').textContent = rotulo;
    b.onclick = () => {
      fecharMenu();
      acao();
    };
    menuVersao.appendChild(b);
  }
  menuVersao.hidden = false;
  const r = novaVersaoBtn.getBoundingClientRect();
  menuVersao.style.left = Math.max(8, Math.min(r.left, innerWidth - menuVersao.offsetWidth - 8)) + 'px';
  menuVersao.style.top = r.bottom + 12 + 'px';
  menuVersao.querySelector('button').focus();
}
novaVersaoBtn.onclick = () => menuVersao.hidden ? abrirMenu() : fecharMenu();
document.addEventListener('mousedown', e => {
  if (!menuVersao.hidden && !menuVersao.contains(e.target) && !novaVersaoBtn.contains(e.target)) fecharMenu();
});
importarInput.onchange = async () => {
  const f = importarInput.files[0];
  importarInput.value = '';
  if (!f) return;
  try {
    const j = JSON.parse(await f.text());
    if (!prancheta.ehCanvas(j)) throw new Error('não é um canvas');
    novaVersao({
      dados: {
        ...j,
        comentarios: []
      }
    });
  } catch {
    avisar('Este arquivo não é um canvas exportado daqui. Escolha um .json de Exportar.');
  }
};
const avisoEl = document.getElementById('aviso');
let avisoTimer = null;
function avisar(texto, rotulo, acao) {
  avisoEl.textContent = '';
  const s = document.createElement('span');
  s.textContent = texto;
  avisoEl.appendChild(s);
  if (rotulo) {
    const b = document.createElement('button');
    b.textContent = rotulo;
    b.onclick = () => {
      avisoEl.hidden = true;
      acao();
    };
    avisoEl.appendChild(b);
  }
  avisoEl.hidden = false;
  clearTimeout(avisoTimer);
  avisoTimer = setTimeout(() => {
    avisoEl.hidden = true;
  }, rotulo ? 7000 : 3500);
}
const wfExportarBtn = document.getElementById('wf-exportar');
const divAcoes = document.getElementById('div-acoes');
const ehPrancheta = t => t?.tipo === 'canvas';
const emWireframe = () => ehPrancheta(atual);
function abrir(id) {
  const t = catalogo.produtos.flatMap(p => p.telas).find(x => x.id === id);
  if (!t) return;
  atual = t;
  document.title = t.titulo + ' · ' + MARCA;
  if (idDoHash() !== t.id) history.replaceState(null, '', '#' + encodeURIComponent(t.id));
  modoAncora(false);
  fecharCard();
  abrirLista(false);
  fecharMenu();
  vaoAberto = null;
  mostrarResolvidos = false;
  const tema = temaDe(t);
  if (tema) {
    ultimas[tema.produto.id + ':' + tema.chave] = t.id;
    gravarJSON(ULTIMA_LS, ultimas);
  }
  const wf = ehPrancheta(t);
  document.body.classList.toggle('prancheta', wf);
  if (!wf) document.body.classList.remove('sem-ui');
  frame.style.colorScheme = wf && document.documentElement.dataset.tema === 'escuro' ? 'dark' : 'light';
  frame.src = wf ? prancheta.url(t) : fresco(t.arquivo);
  document.body.classList.toggle('desktop', !wf && t.chrome === 'desktop');
  const palco = t.palco;
  document.body.classList.toggle('emoldurado', !!palco);
  const raiz = document.documentElement.style;
  if (palco) {
    raiz.setProperty('--palco-largura', (palco.largura || 1280) + 'px');
    raiz.setProperty('--palco-respiro', (palco.respiro ?? 28) + 'px');
    raiz.setProperty('--palco-altura', palco.altura ? palco.altura + 'px' : '100%');
  } else {
    raiz.removeProperty('--palco-largura');
    raiz.removeProperty('--palco-respiro');
    raiz.removeProperty('--palco-altura');
  }
  tweaksBtn.hidden = !t.tweaks;
  montarTweaks();
  twk.hidden = !(temSpec() && t.tweaks && tweaksOpen);
  if (temSpec()) setPanelGutter(t.tweaks && tweaksOpen);
  zoomWrap.hidden = !t.zoom;
  newTab.hidden = wf;
  if (!wf) newTab.href = fresco(t.arquivo);
  comentarBtn.hidden = wf;
  ctxLink.hidden = !t.contexto;
  if (t.contexto) ctxLink.href = url(t.contexto);
  wfExportarBtn.hidden = !wf;
  divAcoes.hidden = wf || newTab.hidden && ctxLink.hidden;
  if (wf) {
    resolvidosBtn.hidden = true;
    exportarBtn.hidden = true;
  }
  if (!t.zoom) {
    zoom = null;
  }
  marcarAtiva();
  montarAbas();
  medirAcoes();
}
function medirAcoes() {
  const w = document.getElementById('acoes').offsetWidth;
  document.documentElement.style.setProperty('--s-acoes', w + 'px');
}
window.addEventListener('resize', () => {
  medirAcoes();
  prancheta.area();
});
frame.addEventListener('load', () => {
  if (!atual || emWireframe()) return;
  aplicarScrollFix();
  aplicarFundoDoProto();
  esperarCanvas();
  setTimeout(() => {
    if (emWireframe()) return;
    aplicarScrollFix();
    aplicarFundoDoProto();
    aplicarZoom();
    if (atual.tweaks && tweaksOpen) enviarTweaks(true);
    prepararReview();
  }, 900);
});
const PANEL_GUTTER_CSS = `
  .wrap { padding-right: 340px !important; transition: padding-right .2s ease; }
`;
const SCROLL_FIX_CSS = `
  html, body { overflow: auto !important; }
  .wrap {
    height: auto !important;
    min-height: 100vh;
    overflow: visible !important;
    align-items: safe center !important;
    justify-content: safe center !important;
  }
`;
function aplicarScrollFix() {
  if (atual?.chrome !== 'phone') return;
  const d = frame.contentDocument;
  if (!d?.head || d.getElementById('__scroll_fix')) return;
  const el = d.createElement('style');
  el.id = '__scroll_fix';
  el.textContent = SCROLL_FIX_CSS;
  d.head.appendChild(el);
}
const FUNDO_CSS = `
  html, body, .wrap { background: transparent !important; }
`;
const TWEAKS_ESCURO_CSS = `
  .twk-panel { background: rgba(23,31,44,.94) !important; color: #EEF1F6 !important;
    border-color: rgba(255,255,255,.12) !important; }
  .twk-panel .twk-x { color: rgba(238,241,246,.6) !important; }
  .twk-panel .twk-lbl, .twk-panel .twk-num-lbl { color: rgba(238,241,246,.78) !important; }
  .twk-panel .twk-val, .twk-panel .twk-sect, .twk-panel .twk-num-unit { color: rgba(238,241,246,.5) !important; }
  .twk-panel .twk-field, .twk-panel .twk-num, .twk-panel .twk-btn { background: rgba(255,255,255,.08) !important;
    color: inherit !important; border-color: rgba(255,255,255,.14) !important; }
  .twk-panel .twk-seg { background: rgba(255,255,255,.08) !important; }
  .twk-panel .twk-seg-thumb { background: rgba(255,255,255,.18) !important; }
  .twk-panel .twk-slider { background: rgba(255,255,255,.18) !important; }
  .twk-panel .twk-toggle:not([data-on="1"]) { background: rgba(255,255,255,.22) !important; }
  .twk-panel .twk-body::-webkit-scrollbar-thumb { background: rgba(255,255,255,.2) !important; }
  /* As notas ao lado do celular usam os tokens de produção: no escuro, só elas
     trocam de tinta. O celular não muda, é o produto. */
  .side { --foreground: #EEF1F6; --muted-foreground: #A3AEC0; --border: rgba(255,255,255,.16); --tenant-primary: #A9BBFF; }
`;
const TOKENS_MESA = {
  '--muted': '#0D131D',
  '--foreground': '#EEF1F6',
  '--muted-foreground': '#A3AEC0',
  '--background': '#171F2C',
  '--border': 'rgba(255,255,255,.14)'
};
function mesaEscuraCSS(d) {
  const raiz = getComputedStyle(d.documentElement);
  const escuros = Object.entries(TOKENS_MESA).map(([k, v]) => `${k}: ${v};`).join(' ');
  const claros = Object.keys(TOKENS_MESA).map(k => `${k}: ${raiz.getPropertyValue(k)};`).join(' ');
  return `
    html, body { background: #0D131D !important; }
    .canvas, .barra, .legenda, .mudancas, .painel, .ranking { ${escuros} color: #EEF1F6; }
    .frame-rotulo ~ *, .moldura-ref { ${claros} color: ${raiz.getPropertyValue('--foreground')}; }
  `;
}
function sincronizarGrade(mundo) {
  const canvas = mundo.parentElement;
  if (mundo.__grade || canvas.style.backgroundPosition) return;
  mundo.__grade = true;
  const seguir = () => {
    const m = /translate\(([-\d.]+)px,\s*([-\d.]+)px\)\s*scale\(([\d.]+)\)/.exec(mundo.style.transform);
    if (!m) return;
    const [x, y, z] = [Number(m[1]), Number(m[2]), Number(m[3])];
    let passo = 24 * z;
    while (passo < 12) passo *= 2;
    canvas.style.backgroundSize = passo + 'px ' + passo + 'px';
    canvas.style.backgroundPosition = x % passo + 'px ' + y % passo + 'px';
  };
  new MutationObserver(seguir).observe(mundo, {
    attributes: true,
    attributeFilter: ['style']
  });
  seguir();
}
function aplicarFundoDoProto() {
  const d = frame.contentDocument;
  if (!d?.head || emWireframe()) return;
  const escuro = document.documentElement.dataset.tema === 'escuro';
  const mundo = d.querySelector('.canvas > .mundo');
  let css = '';
  if (atual?.chrome === 'phone') css = FUNDO_CSS + (escuro ? TWEAKS_ESCURO_CSS : '');else if (mundo && escuro) css = mesaEscuraCSS(d);
  if (mundo) sincronizarGrade(mundo);
  let el = d.getElementById('__studio_fundo');
  if (!el) {
    el = d.createElement('style');
    el.id = '__studio_fundo';
    d.head.appendChild(el);
  }
  el.textContent = css;
}
function esperarCanvas(tentativas = 30) {
  const d = frame.contentDocument;
  if (emWireframe() || atual?.chrome !== 'desktop' || !d) return;
  if (d.querySelector('.canvas > .mundo')) {
    aplicarFundoDoProto();
    return;
  }
  if (tentativas > 0) setTimeout(() => esperarCanvas(tentativas - 1), 300);
}
function setPanelGutter(on) {
  if (document.body.classList.contains('emoldurado')) {
    document.documentElement.style.setProperty('--twk-faixa', on ? '282px' : '0px');
    setTimeout(() => frame.contentWindow?.dispatchEvent(new Event('resize')), 220);
    return;
  }
  const d = frame.contentDocument;
  if (!d) return;
  let el = d.getElementById('__panel_gutter');
  if (on) {
    if (!el) {
      el = d.createElement('style');
      el.id = '__panel_gutter';
      d.head.appendChild(el);
    }
    el.textContent = PANEL_GUTTER_CSS;
  } else if (el) {
    el.remove();
  }
  setTimeout(() => {
    frame.contentWindow?.dispatchEvent(new Event('resize'));
    if (zoom !== null) aplicarZoom();
  }, 220);
}
const twk = document.getElementById('twk');
const twkBody = document.getElementById('twk-body');
function temSpec() {
  return Array.isArray(atual?.tweaksSpec) && atual.tweaksSpec.length > 0;
}
function montarTweaks() {
  twkBody.textContent = '';
  if (!temSpec()) return;
  for (const item of atual.tweaksSpec) {
    if (item.tipo === 'secao') {
      const d = document.createElement('div');
      d.className = 'twk-sect';
      d.textContent = item.rotulo;
      twkBody.appendChild(d);
    } else if (item.tipo === 'segmentado') {
      const wrap = document.createElement('div');
      const l = document.createElement('span');
      l.className = 'twk-lbl';
      l.textContent = item.rotulo;
      wrap.appendChild(l);
      const seg = document.createElement('div');
      seg.className = 'twk-seg' + (item.opcoes.length > 3 ? ' muitas' : '');
      for (const o of item.opcoes) {
        const b = document.createElement('button');
        b.textContent = o.rotulo;
        b.setAttribute('aria-pressed', String(o.v === item.valor));
        b.onclick = () => {
          for (const x of seg.querySelectorAll('button')) x.setAttribute('aria-pressed', String(x === b));
          enviarTweak(item.id, o.v);
        };
        seg.appendChild(b);
      }
      wrap.appendChild(seg);
      twkBody.appendChild(wrap);
    } else if (item.tipo === 'botao') {
      const b = document.createElement('button');
      b.className = 'twk-btn';
      b.textContent = item.rotulo;
      b.onclick = () => enviarTweak(item.id, true);
      twkBody.appendChild(b);
      if (item.nota) {
        const n = document.createElement('div');
        n.className = 'twk-nota';
        n.textContent = item.nota;
        twkBody.appendChild(n);
      }
    }
  }
}
function enviarTweak(id, valor) {
  frame.contentWindow?.postMessage({
    type: '__tweak',
    id,
    valor
  }, '*');
}
function syncTweaksBtn() {
  tweaksBtn.setAttribute('aria-pressed', tweaksOpen ? 'true' : 'false');
}
function enviarTweaks(open) {
  if (temSpec()) {
    twk.hidden = !open;
    setPanelGutter(open);
    syncTweaksBtn();
    return;
  }
  frame.contentWindow?.postMessage({
    type: open ? '__activate_edit_mode' : '__deactivate_edit_mode'
  }, '*');
  setPanelGutter(open);
  syncTweaksBtn();
}
window.addEventListener('message', e => {
  const t = e?.data?.type;
  if (t === '__edit_mode_available') {
    if (tweaksOpen) enviarTweaks(true);
  } else if (t === '__edit_mode_dismissed') {
    tweaksOpen = false;
    syncTweaksBtn();
    setPanelGutter(false);
  }
});
document.getElementById('twk-x').onclick = () => {
  tweaksOpen = false;
  enviarTweaks(false);
};
tweaksBtn.onclick = () => {
  tweaksOpen = !tweaksOpen;
  enviarTweaks(tweaksOpen);
};
syncTweaksBtn();
let zoom = null;
let fitGuard = null;
function aplicarZoom() {
  const d = frame.contentDocument;
  if (!d || !atual?.zoom) return;
  const label = document.getElementById('zoomlabel');
  fitGuard?.disconnect();
  fitGuard = null;
  if (zoom === null) {
    d.documentElement.style.removeProperty('--fit');
    frame.contentWindow?.dispatchEvent(new Event('resize'));
    label.textContent = 'Ajustar';
    return;
  }
  d.documentElement.style.setProperty('--fit', String(zoom));
  label.textContent = Math.round(zoom * 100) + '%';
  fitGuard = new MutationObserver(() => {
    if (zoom === null) return;
    const cur = d.documentElement.style.getPropertyValue('--fit');
    if (cur !== String(zoom)) d.documentElement.style.setProperty('--fit', String(zoom));
  });
  fitGuard.observe(d.documentElement, {
    attributes: true,
    attributeFilter: ['style']
  });
}
function bumpZoom(delta) {
  const d = frame.contentDocument;
  const measured = parseFloat(d?.documentElement.style.getPropertyValue('--fit') || '1');
  const base = zoom ?? (Number.isFinite(measured) ? measured : 1);
  zoom = Math.min(2.5, Math.max(0.4, Math.round((base + delta) * 20) / 20));
  aplicarZoom();
}
document.getElementById('zoomin').onclick = () => bumpZoom(0.1);
document.getElementById('zoomout').onclick = () => bumpZoom(-0.1);
document.getElementById('zoomlabel').onclick = () => {
  zoom = null;
  aplicarZoom();
};
function alternarLateral() {
  const raiz = document.documentElement;
  const rail = raiz.dataset.lateral !== 'rail';
  if (rail) raiz.dataset.lateral = 'rail';else delete raiz.dataset.lateral;
  try {
    localStorage.setItem(SIDEBAR_LS, rail ? 'rail' : 'aberta');
  } catch {}
  reavaliarPalco();
}
function reavaliarPalco() {
  setTimeout(() => {
    frame.contentWindow?.dispatchEvent(new Event('resize'));
    if (zoom !== null) aplicarZoom();
    medirAcoes();
    prancheta.area();
  }, 200);
}
document.getElementById('toggle').onclick = alternarLateral;
const temaBtn = document.getElementById('tema');
const temaRot = document.getElementById('tema-rot');
function syncTema() {
  const escuro = document.documentElement.dataset.tema === 'escuro';
  temaRot.textContent = escuro ? 'Tema claro' : 'Tema escuro';
  temaBtn.title = temaRot.textContent;
}
temaBtn.onclick = () => {
  const novo = document.documentElement.dataset.tema === 'escuro' ? 'claro' : 'escuro';
  document.documentElement.dataset.tema = novo;
  try {
    localStorage.setItem(TEMA_LS, novo);
  } catch {}
  syncTema();
  aplicarFundoDoProto();
  prancheta.tema();
};
syncTema();
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
  let salvo = null;
  try {
    salvo = localStorage.getItem(TEMA_LS);
  } catch {}
  if (salvo) return;
  document.documentElement.dataset.tema = e.matches ? 'escuro' : 'claro';
  syncTema();
  aplicarFundoDoProto();
  prancheta.tema();
});
busca.addEventListener('input', () => montar(busca.value));
busca.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    busca.value = '';
    montar('');
    busca.blur();
  }
  if (e.key === 'Enter') {
    const primeira = nav.querySelector('.tema[data-chave]');
    if (primeira) {
      primeira.click();
      busca.blur();
    }
  }
});
document.addEventListener('keydown', e => {
  const digitando = /^(INPUT|TEXTAREA)$/.test(e.target.tagName) || e.target.isContentEditable;
  if (e.key === 'Escape' && !menuVersao.hidden) {
    fecharMenu();
    novaVersaoBtn.focus();
    return;
  }
  if ((e.metaKey || e.ctrlKey) && (e.key === 'b' || e.key === 'B')) {
    e.preventDefault();
    alternarLateral();
    return;
  }
  if (!emWireframe() && teclaReview(e)) return;
  if (e.key === '/' && !digitando) {
    e.preventDefault();
    busca.focus();
    busca.select();
    return;
  }
  if (digitando || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    if (!temasVisiveis.length) return;
    e.preventDefault();
    const tema = temaDe(atual);
    const i = temasVisiveis.findIndex(t => t.chave === tema?.chave && t.produto === tema?.produto);
    const prox = e.key === 'ArrowDown' ? i < 0 ? 0 : Math.min(temasVisiveis.length - 1, i + 1) : i < 0 ? 0 : Math.max(0, i - 1);
    location.hash = '#' + versaoDeAbertura(temasVisiveis[prox]).id;
  }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    const tema = temaDe(atual);
    if (!tema || tema.versoes.length < 2) return;
    e.preventDefault();
    const cron = [...tema.versoes].reverse();
    const i = cron.indexOf(atual) + (e.key === 'ArrowRight' ? 1 : -1);
    if (cron[i]) location.hash = '#' + cron[i].id;
  }
});
const rotulo = b => b.querySelector('.rot') || b;
copiarBtn.addEventListener('click', async () => {
  const link = location.origin + location.pathname + location.search + (atual ? '#' + atual.id : '');
  const el = rotulo(copiarBtn);
  const antes = el.textContent;
  try {
    await navigator.clipboard.writeText(link);
    el.textContent = 'Copiado';
  } catch {
    avisar(link);
    return;
  }
  setTimeout(() => {
    el.textContent = antes;
  }, 1400);
});
wfExportarBtn.onclick = () => prancheta.exportar(atual.titulo);
comentarBtn.addEventListener('click', () => {
  if (comentando) {
    modoAncora(false);
    return;
  }
  abrirLista(!listaAberta);
});
entrarBtn.addEventListener('click', () => {
  abrirLista(false);
  modoAncora(true);
});
document.addEventListener('mousedown', e => {
  if (!listaAberta) return;
  if (listaEl.contains(e.target) || comentarBtn.contains(e.target)) return;
  abrirLista(false);
});
window.addEventListener('resize', () => {
  if (listaAberta) posicionarLista();
});
resolvidosBtn.addEventListener('click', () => {
  mostrarResolvidos = !mostrarResolvidos;
  fecharCard();
  renderizarPins();
  if (listaAberta) montarLista();
});
exportarBtn.addEventListener('click', exportarReview);
const RV_LARG = 210;
const RV_FOLGA = 14;
const RV_VAO = 250;
const RV_TRILHO = 34;
const REVIEW_MIRA_CSS = `
  *, *::before, *::after { cursor: crosshair !important; }
  #__review_layer, #__review_layer * { cursor: default !important; }
  #__review_layer .rv-pin, #__review_layer .rv-btn, #__review_layer .rv-cor { cursor: pointer !important; }
  #__review_layer .rv-txt { cursor: text !important; }
`;
const REVIEW_CSS = `
  #__review_layer { position: absolute; top: 0; left: 0; width: 0; height: 0;
    z-index: 2147483000; pointer-events: none; }
  #__review_layer, #__review_layer * { box-sizing: border-box; letter-spacing: 0;
    font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
  #__review_layer .rv-mira { position: absolute; pointer-events: none;
    border: 2px solid #d97757; border-radius: 7px; background: rgb(217 119 87 / .10); }
  #__review_layer .rv-rot { position: absolute; left: -2px; top: -23px; max-width: 340px;
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    background: #d97757; color: #fff; font-size: 11px; font-weight: 600; line-height: 1;
    padding: 5px 8px; border-radius: 5px; }
  #__review_layer .rv-rot[data-abaixo="1"] { top: 100%; margin-top: 4px; }

  /* Balão de comentário: 20px, número dentro. Resolvido = vazado, cinza. */
  #__review_layer .rv-pin { position: absolute; pointer-events: auto;
    width: 24px; height: 24px; padding: 0; border: 0; background: none;
    line-height: 0; filter: drop-shadow(0 1px 3px rgb(0 0 0 / .3)); }
  #__review_layer .rv-pin svg { display: block; overflow: visible; }
  #__review_layer .rv-pin[data-sel="1"] svg { transform: scale(1.15); transform-origin: 12px 11px; }
  #__review_layer .rv-orfaos { position: fixed; top: 10px; right: 10px;
    display: flex; gap: 4px; pointer-events: auto; }
  #__review_layer .rv-orfaos .rv-pin { position: static; }

  /* Conector: 1px tracejado, opacidade baixa. Sutil, não decorativo. */
  #__review_layer .rv-fio { position: absolute; pointer-events: none; overflow: visible; }
  #__review_layer .rv-fio line { stroke: var(--rv-cor, #d97757); stroke-width: 1;
    stroke-dasharray: 3 4; opacity: .5; }

  /* Cartão: a mesma casca para ler e para escrever — é o mesmo objeto em dois
     estados, não duas UIs. */
  #__review_layer .rv-card { position: absolute; pointer-events: auto; width: ${RV_LARG}px;
    display: flex; flex-direction: column; gap: 6px; padding: 9px 10px;
    background: #fff; color: #29261b;
    border: 1px solid var(--rv-cor, #e5e1d8); border-radius: 10px;
    box-shadow: 0 8px 22px rgb(0 0 0 / .16); }
  /* Canto de último recurso. À ESQUERDA de propósito: a direita é do painel de
     Tweaks do protótipo, que é fixed dentro do mesmo documento. */
  #__review_layer .rv-card[data-fixo="1"] { position: fixed; top: 44px; left: 10px; }
  #__review_layer .rv-alvo { display: flex; align-items: center; gap: 5px;
    font-size: 11px; line-height: 1.3; color: #8a8578; min-width: 0; }
  #__review_layer .rv-alvo b { flex: 1; min-width: 0; font-weight: 500; color: #78716c;
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  #__review_layer .rv-txt { width: 100%; min-height: 60px; resize: vertical;
    font: inherit; font-size: 13px; line-height: 1.45; color: #29261b; background: #fff;
    border: 1px solid #e5e1d8; border-radius: 8px; padding: 7px; outline: none; }
  #__review_layer .rv-txt:focus { border-color: var(--rv-cor, #d97757); }
  #__review_layer .rv-lido { font-size: 13px; line-height: 1.45;
    white-space: pre-wrap; overflow-wrap: anywhere; }
  #__review_layer .rv-aviso { font-size: 11px; line-height: 1.35; color: #8a5a2b;
    background: #fdf3e6; border-radius: 6px; padding: 5px 7px; }
  #__review_layer .rv-aviso b { font-weight: 600; }

  /* Rodapé: pontinhos de cor à esquerda, ações à direita. Sem moldura — as
     ações só ganham contraste no hover, para ficarem fora do caminho. */
  #__review_layer .rv-pe { display: flex; align-items: center; gap: 4px; min-width: 0; }
  #__review_layer .rv-btn { flex: 0 0 auto; white-space: nowrap; }
  #__review_layer .rv-cores { display: flex; align-items: center; gap: 4px; margin-right: auto; }
  #__review_layer .rv-cor { width: 12px; height: 12px; padding: 0; border-radius: 999px;
    border: 1px solid rgb(0 0 0 / .12); }
  #__review_layer .rv-cor[aria-pressed="true"] { box-shadow: 0 0 0 2px #fff, 0 0 0 3.5px currentColor; }
  #__review_layer .rv-ac { font: inherit; font-size: 12px; line-height: 1;
    padding: 4px 5px; border: 0; border-radius: 6px; background: none; color: #b8b3a8;
    display: inline-flex; align-items: center; }
  #__review_layer .rv-ac:hover { color: #29261b; background: #f4f2ec; }
  /* Excluir apaga sem confirmar e sem desfazer, então o glifo tem de NOMEAR o
     que faz. ✕ é o glifo universal de fechar: quem clicasse esperando fechar o
     cartão perderia a anotação. Achado do Shakespeare ao revisar a copy. */
  #__review_layer .rv-excluir:hover { color: #b3261e; background: #fdecea; }
  /* Balão realocado pelo caminho CSS, não pelo texto: pode ser o elemento
     errado. O anel pontilhado diz isso sem gritar. */
  #__review_layer .rv-pin[data-incerto="1"] { outline: 1.5px dashed #b8b3a8;
    outline-offset: 1px; border-radius: 6px; }
  #__review_layer .rv-btn { font: inherit; font-size: 12px; padding: 4px 9px;
    color: #29261b; background: #fff; border: 1px solid #e5e1d8; border-radius: 7px; }
  #__review_layer .rv-btn.rv-cheio { color: #fff; font-weight: 600;
    background: var(--rv-cor, #d97757); border-color: transparent; }
  #__review_layer .rv-dica { margin-right: auto; font-size: 10.5px; color: #b8b3a8; }
`;
function svgBalao(n, hex, resolvido) {
  const tinta = resolvido ? 'none' : hex;
  const traco = resolvido ? '#a8a29e' : 'none';
  const texto = resolvido ? '#78716c' : corLegivel(hex);
  return `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20 2H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h3v4l5-4h8a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Z"
      fill="${tinta}" stroke="${traco}" stroke-width="1.6" stroke-linejoin="round"/>
    <text x="12" y="13.5" text-anchor="middle" fill="${texto}"
      font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" font-weight="700">${n}</text>
  </svg>`;
}
function corLegivel(hex) {
  const n = parseInt(String(hex || '').replace('#', ''), 16);
  if (!Number.isFinite(n)) return '#ffffff';
  const canal = v => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  const L = 0.2126 * canal(n >> 16 & 255) + 0.7152 * canal(n >> 8 & 255) + 0.0722 * canal(n & 255);
  return L > 0.45 ? '#1c1917' : '#ffffff';
}
const REVIEW_STUB = {
  criar(el, doc, telaFallback) {
    const host = el.closest ? el.closest('[data-screen-label]') : null;
    return {
      tela: host && host.getAttribute('data-screen-label') || telaFallback || '',
      tag: (el.tagName || '').toLowerCase(),
      texto: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60)
    };
  },
  rotulo(a) {
    const partes = [];
    if (a.tela) partes.push(`"${a.tela}"`);
    if (a.tag) partes.push(a.tag);
    if (a.texto) partes.push(`"${a.texto}"`);
    return partes.join(' > ');
  },
  resolver() {
    return null;
  }
};
const RV_CHAVE = 'canvia:review:v1';
const STORE_STUB = {
  CORES: [{
    id: 'coral',
    nome: 'Coral',
    hex: '#d97757'
  }, {
    id: 'ambar',
    nome: 'Âmbar',
    hex: '#eda100'
  }, {
    id: 'verde',
    nome: 'Verde',
    hex: '#1baf7a'
  }, {
    id: 'azul',
    nome: 'Azul',
    hex: '#2a78d6'
  }, {
    id: 'roxo',
    nome: 'Roxo',
    hex: '#7c5cff'
  }],
  _ler() {
    try {
      return (JSON.parse(localStorage.getItem(RV_CHAVE)) || []).map(STORE_STUB._migrar);
    } catch {
      return [];
    }
  },
  _gravar(l) {
    try {
      localStorage.setItem(RV_CHAVE, JSON.stringify(l));
    } catch (err) {
      console.error('[review] não consegui gravar os comentários.', err);
    }
  },
  _migrar(c) {
    if (!c.cor) c.cor = STORE_STUB.CORES[0].id;
    if (!c.estado) c.estado = 'aberto';
    return c;
  },
  listar(tela, o) {
    const inc = !!(o && o.incluirResolvidos);
    return STORE_STUB._ler().filter(c => c.tela === tela && (inc || c.estado === 'aberto')).sort((a, b) => String(a.criadoEm).localeCompare(String(b.criadoEm)));
  },
  criar(d) {
    const c = {
      id: 'rv' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      tela: d.tela,
      arquivo: d.arquivo,
      ancora: d.ancora,
      texto: d.texto,
      cor: d.cor || STORE_STUB.CORES[0].id,
      estado: 'aberto',
      criadoEm: new Date().toISOString(),
      atualizadoEm: null,
      resolvidoEm: null
    };
    const l = STORE_STUB._ler();
    l.push(c);
    STORE_STUB._gravar(l);
    return c;
  },
  _mexer(id, fn) {
    const l = STORE_STUB._ler();
    const c = l.find(x => x.id === id);
    if (!c) return null;
    fn(c);
    STORE_STUB._gravar(l);
    return c;
  },
  atualizar(id, p) {
    return STORE_STUB._mexer(id, c => {
      if (p.texto !== undefined) c.texto = p.texto;
      if (p.cor !== undefined) c.cor = p.cor;
      c.atualizadoEm = new Date().toISOString();
    });
  },
  resolver(id) {
    return STORE_STUB._mexer(id, c => {
      c.estado = 'resolvido';
      c.resolvidoEm = new Date().toISOString();
    });
  },
  reabrir(id) {
    return STORE_STUB._mexer(id, c => {
      c.estado = 'aberto';
      c.resolvidoEm = null;
    });
  },
  excluir(id) {
    const l = STORE_STUB._ler();
    const resto = l.filter(c => c.id !== id);
    if (resto.length === l.length) return false;
    STORE_STUB._gravar(resto);
    return true;
  },
  contar(tela) {
    const l = STORE_STUB._ler().filter(c => c.tela === tela);
    return {
      abertos: l.filter(c => c.estado === 'aberto').length,
      resolvidos: l.filter(c => c.estado === 'resolvido').length
    };
  },
  exportarMarkdown(tela, o) {
    const arq = o && o.arquivo || '';
    const titulo = o && o.titulo || tela;
    const todos = STORE_STUB.listar(tela, {
      incluirResolvidos: true
    });
    const dia = v => {
      const t = new Date(v);
      return isNaN(t) ? '' : t.toLocaleDateString('pt-BR');
    };
    const bloco = (c, i) => `### ${i + 1} · ${rotuloCurto(c.ancora)}` + (c.estado === 'resolvido' ? ` — resolvido em ${dia(c.resolvidoEm)}` : '') + `\n\`${rotuloCompleto(c.ancora)}\`\n\n${c.texto}\n`;
    const abertos = todos.map((c, i) => [c, i]).filter(([c]) => c.estado === 'aberto');
    const resolvidos = todos.map((c, i) => [c, i]).filter(([c]) => c.estado === 'resolvido');
    let md = `# Review — ${titulo}\n\`${arq}\` · ${abertos.length} abertos · ` + `${resolvidos.length} resolvidos · exportado em ${dia(Date.now())}\n`;
    if (abertos.length) md += `\n## Abertos\n\n` + abertos.map(([c, i]) => bloco(c, i)).join('\n');
    if (resolvidos.length) md += `\n## Resolvidos\n\n` + resolvidos.map(([c, i]) => bloco(c, i)).join('\n');
    return md;
  }
};
let comentando = false;
let avisouStubAncora = false;
let avisouStubStore = false;
let camada = null;
let mira = null;
let card = null;
let fio = null;
let alvoDaMira = null;
let mostrarResolvidos = false;
let vaoAberto = null;
let corPadrao = null;
function apiAncora() {
  const api = frame.contentWindow && frame.contentWindow.__reviewAnchor;
  if (api && api.criar) return api;
  if (!avisouStubAncora) {
    avisouStubAncora = true;
    console.warn('[review] __reviewAnchor ausente — usando o stub local do shell.');
  }
  return REVIEW_STUB;
}
function store() {
  const s = window.__reviewStore;
  if (s && s.listar && s.criar) return s;
  if (!avisouStubStore) {
    avisouStubStore = true;
    console.warn('[review] __reviewStore ausente — usando o stub local do shell.');
  }
  return STORE_STUB;
}
function cores() {
  const c = store().CORES;
  return Array.isArray(c) && c.length ? c : STORE_STUB.CORES;
}
function hexDaCor(id) {
  const c = cores().find(x => x.id === id);
  return c && c.hex || cores()[0].hex;
}
function telaAtual() {
  return atual ? atual.id : '';
}
function arquivoAtual() {
  return decodeURIComponent(String(atual && atual.arquivo || '')).split('/').pop();
}
function todosDaTela() {
  try {
    return store().listar(telaAtual(), {
      incluirResolvidos: true
    }) || [];
  } catch (err) {
    console.error('[review] store.listar falhou.', err);
    return [];
  }
}
function prepararCamada() {
  const d = frame.contentDocument;
  if (!d || !d.body) return null;
  if (camada && camada.ownerDocument === d && camada.isConnected) return camada;
  let el = d.getElementById('__review_layer');
  if (!el) {
    const estilo = d.createElement('style');
    estilo.id = '__review_css';
    estilo.textContent = REVIEW_CSS;
    d.head.appendChild(estilo);
    el = d.createElement('div');
    el.id = '__review_layer';
    d.body.appendChild(el);
  }
  camada = el;
  mira = null;
  card = null;
  fio = null;
  return camada;
}
function origemDaCamada(d) {
  const r = camada.getBoundingClientRect();
  const v = d.defaultView;
  return {
    x: r.left + (v ? v.scrollX : 0),
    y: r.top + (v ? v.scrollY : 0)
  };
}
function caixaNaCamada(el, d) {
  const r = el.getBoundingClientRect();
  const v = d.defaultView;
  const o = origemDaCamada(d);
  return {
    top: r.top + (v ? v.scrollY : 0) - o.y,
    left: r.left + (v ? v.scrollX : 0) - o.x,
    largura: r.width,
    altura: r.height,
    visivel: r.width > 0 || r.height > 0
  };
}
function criarAncora(el, d) {
  try {
    return apiAncora().criar(el, d, telaAtual());
  } catch (err) {
    console.error('[review] anchor.js falhou ao criar; caindo no stub.', err);
    return REVIEW_STUB.criar(el, d, telaAtual());
  }
}
function resolverAncora(ancora, d) {
  const api = apiAncora();
  const vazio = {
    el: null,
    incerto: false
  };
  try {
    if (api.resolverComo) {
      const r = api.resolverComo(ancora, d, telaAtual()) || {};
      return {
        el: r.el || null,
        incerto: !!r.el && r.por !== 'texto'
      };
    }
    if (!api.resolver) return vazio;
    return {
      el: api.resolver(ancora, d, telaAtual()) || null,
      incerto: false
    };
  } catch (err) {
    console.error('[review] anchor.js falhou ao resolver.', err);
    return vazio;
  }
}
function rotuloCurto(ancora) {
  if (!ancora) return '';
  const t = ancora.texto ? `"${ancora.texto}"` : '';
  const base = [ancora.tag, t].filter(Boolean).join(' ');
  const d = ancora.deslocamento;
  return d ? `${d.papel || d.tag} · em ${base}` : base;
}
function rotuloCompleto(ancora) {
  try {
    return apiAncora().rotulo(ancora, arquivoAtual());
  } catch {
    return REVIEW_STUB.rotulo(ancora);
  }
}
function desenharMira(el, d) {
  if (!prepararCamada()) return;
  if (!mira || !mira.isConnected) {
    mira = d.createElement('div');
    mira.className = 'rv-mira';
    mira.innerHTML = '<span class="rv-rot"></span>';
    camada.appendChild(mira);
  }
  const c = caixaNaCamada(el, d);
  mira.style.top = c.top + 'px';
  mira.style.left = c.left + 'px';
  mira.style.width = c.largura + 'px';
  mira.style.height = c.altura + 'px';
  const rot = mira.firstElementChild;
  rot.textContent = rotuloCurto(criarAncora(el, d)) || el.tagName.toLowerCase();
  rot.setAttribute('data-abaixo', el.getBoundingClientRect().top < 26 ? '1' : '0');
}
function apagarMira() {
  if (mira && mira.isConnected) mira.remove();
  mira = null;
  alvoDaMira = null;
}
function caixaDoPalco(el, d) {
  const v = d.defaultView;
  const larg = d.documentElement.clientWidth;
  if (atual && atual.chrome === 'phone') {
    let n = el,
      palco = el;
    while (n && n !== d.body && n !== d.documentElement) {
      if (n.getBoundingClientRect().width >= larg * 0.9) break;
      palco = n;
      n = n.parentElement;
    }
    const r = palco.getBoundingClientRect();
    return {
      esq: r.left,
      dir: r.right
    };
  }
  const cs = v ? v.getComputedStyle(d.body) : null;
  const r = d.body.getBoundingClientRect();
  return {
    esq: r.left + (cs ? parseFloat(cs.paddingLeft) || 0 : 0),
    dir: r.right - (cs ? parseFloat(cs.paddingRight) || 0 : 0)
  };
}
function medirVao(el, d) {
  const p = caixaDoPalco(el, d);
  const larg = d.documentElement.clientWidth;
  return {
    esq: Math.max(0, p.esq),
    dir: Math.max(0, larg - p.dir),
    palco: p
  };
}
function abrirVao(d, lado, px) {
  let el = d.getElementById('__review_vao');
  if (!el) {
    el = d.createElement('style');
    el.id = '__review_vao';
    d.head.appendChild(el);
  }
  el.textContent = `body { padding-inline-${lado === 'esq' ? 'start' : 'end'}: ${Math.round(px)}px !important; }`;
  vaoAberto = lado;
  void d.body.offsetWidth;
}
function fecharVao() {
  const d = frame.contentDocument;
  const el = d && d.getElementById('__review_vao');
  if (el) el.remove();
  vaoAberto = null;
}
function fecharCard() {
  if (card && card.isConnected) card.remove();
  if (fio && fio.isConnected) fio.remove();
  card = null;
  fio = null;
  if (vaoAberto) {
    fecharVao();
    agendarReposicionamento();
  }
}
function desenharFio(caixaEl, caixaCard, d) {
  if (fio && fio.isConnected) fio.remove();
  fio = null;
  if (!caixaEl) return;
  const cardDir = caixaCard.left > caixaEl.left;
  const x1 = cardDir ? caixaEl.left + caixaEl.largura : caixaEl.left;
  const y1 = caixaEl.top + Math.min(14, caixaEl.altura / 2);
  const x2 = cardDir ? caixaCard.left : caixaCard.left + RV_LARG;
  const y2 = caixaCard.top + 14;
  const esq = Math.min(x1, x2);
  const topo = Math.min(y1, y2);
  const larg = Math.max(1, Math.abs(x2 - x1));
  const alt = Math.max(1, Math.abs(y2 - y1));
  fio = d.createElementNS('http://www.w3.org/2000/svg', 'svg');
  fio.setAttribute('class', 'rv-fio');
  fio.style.left = esq + 'px';
  fio.style.top = topo + 'px';
  fio.setAttribute('width', String(larg));
  fio.setAttribute('height', String(alt));
  fio.innerHTML = `<line x1="${x1 - esq}" y1="${y1 - topo}" x2="${x2 - esq}" y2="${y2 - topo}"/>`;
  camada.insertBefore(fio, camada.firstChild);
}
function posicionarCard(el, d) {
  if (!el) return;
  const preciso = RV_LARG + RV_FOLGA * 2;
  const melhor = v => v.dir >= v.esq ? 'dir' : 'esq';
  let vao = medirVao(el, d);
  let lado = melhor(vao);
  if (Math.max(vao.dir, vao.esq) < preciso) {
    abrirVao(d, 'dir', preciso + RV_FOLGA);
    vao = medirVao(el, d);
    lado = melhor(vao);
  }
  if (Math.max(vao.dir, vao.esq) < preciso) {
    fecharVao();
    card.setAttribute('data-fixo', '1');
    if (fio && fio.isConnected) fio.remove();
    fio = null;
    return;
  }
  const caixa = caixaNaCamada(el, d);
  const o = origemDaCamada(d);
  const v0 = d.defaultView ? d.defaultView.scrollX : 0;
  const bordaEsq = vao.palco.esq + v0 - o.x;
  const bordaDir = vao.palco.dir + v0 - o.x;
  let esq = lado === 'dir' ? bordaDir + RV_FOLGA : bordaEsq - RV_LARG - RV_FOLGA;
  const v = d.defaultView;
  const visX = v ? v.scrollX : 0;
  const visLarg = d.documentElement.clientWidth;
  esq = Math.min(esq, visX + visLarg - RV_LARG - 4 - o.x);
  esq = Math.max(esq, visX + 4 - o.x);
  card.style.left = esq + 'px';
  card.style.top = Math.max(4 - o.y, caixa.top) + 'px';
  desenharFio(caixa, {
    left: esq,
    top: Math.max(4 - o.y, caixa.top)
  }, d);
}
function montarCores(caixa, corAtual, aoTrocar) {
  const alvo = caixa.querySelector('.rv-cores');
  if (!alvo) return;
  alvo.textContent = '';
  cores().forEach(c => {
    const b = caixa.ownerDocument.createElement('button');
    b.type = 'button';
    b.className = 'rv-cor';
    b.style.background = c.hex;
    b.style.color = c.hex;
    b.title = c.nome;
    b.setAttribute('aria-label', c.nome);
    b.setAttribute('aria-pressed', c.id === corAtual ? 'true' : 'false');
    b.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      aoTrocar(c.id);
    });
    alvo.appendChild(b);
  });
}
function abrirCard(html, el, d, fixo, cor) {
  fecharCard();
  if (!prepararCamada()) return null;
  card = d.createElement('div');
  card.className = 'rv-card';
  card.style.setProperty('--rv-cor', hexDaCor(cor));
  card.innerHTML = html;
  if (fixo) card.setAttribute('data-fixo', '1');
  camada.appendChild(card);
  if (!fixo && el) posicionarCard(el, d);
  return card;
}
const RV_COMPOR = `
  <div class="rv-alvo"><b class="rv-alvo-txt"></b>
    <button type="button" class="rv-ac rv-copiar" title="Copiar o endereço do elemento">⧉</button></div>
  <textarea class="rv-txt" placeholder="O que muda aqui?"
    title="⏎ salva · ⇧⏎ quebra linha · Esc fecha"></textarea>
  <div class="rv-pe"><span class="rv-cores"></span></div>
  <div class="rv-pe"><span class="rv-dica">⏎ salva</span>
    <button type="button" class="rv-btn rv-cancelar" hidden>Cancelar</button>
    <button type="button" class="rv-btn rv-cheio rv-salvar">Salvar</button></div>
`;
const RV_LER = `
  <div class="rv-alvo"><b class="rv-alvo-txt"></b>
    <button type="button" class="rv-ac rv-copiar" title="Copiar o endereço do elemento">⧉</button></div>
  <div class="rv-aviso" hidden><b>Elemento não encontrado</b><br>O texto mudou ou saiu
    da tela. A anotação está salva.</div>
  <div class="rv-aviso rv-incerto" hidden
    title="O texto mudou desde o comentário. Pode ser o elemento errado — confira antes de mudar algo."
    >Confira se é este elemento</div>
  <div class="rv-lido"></div>
  <div class="rv-pe"><span class="rv-cores"></span>
    <button type="button" class="rv-ac rv-resolver" title="Resolver">✓</button>
    <button type="button" class="rv-ac rv-editar" title="Editar">✎</button>
    <button type="button" class="rv-ac rv-excluir" title="Excluir comentário">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg></button></div>
`;
function abrirComposer(el, d, ancora) {
  const cor = corPadrao || cores()[0].id;
  const caixa = abrirCard(RV_COMPOR, el, d, false, cor);
  if (!caixa) return;
  let corEscolhida = cor;
  caixa.querySelector('.rv-alvo-txt').textContent = rotuloCurto(ancora);
  const pintar = id => {
    corEscolhida = id;
    caixa.style.setProperty('--rv-cor', hexDaCor(id));
    if (fio) fio.style.setProperty('--rv-cor', hexDaCor(id));
    montarCores(caixa, id, pintar);
  };
  montarCores(caixa, corEscolhida, pintar);
  const txt = caixa.querySelector('.rv-txt');
  const cancelar = caixa.querySelector('.rv-cancelar');
  txt.addEventListener('input', () => {
    cancelar.hidden = !txt.value.trim();
  });
  const salvar = () => {
    const texto = txt.value.trim();
    if (!texto) {
      txt.focus();
      return;
    }
    try {
      store().criar({
        tela: telaAtual(),
        arquivo: atual && atual.arquivo || '',
        ancora,
        texto,
        cor: corEscolhida
      });
    } catch (err) {
      console.error('[review] store.criar falhou.', err);
    }
    corPadrao = corEscolhida;
    fecharCard();
    renderizarPins();
  };
  caixa.querySelector('.rv-salvar').addEventListener('click', salvar);
  caixa.querySelector('.rv-cancelar').addEventListener('click', fecharCard);
  caixa.querySelector('.rv-copiar').addEventListener('click', () => copiarAncora(ancora));
  txt.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      salvar();
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      fecharCard();
    }
  });
  txt.focus();
}
function abrirLeitura(comentario, el, d, orfao, incerto) {
  const caixa = abrirCard(RV_LER, el, d, orfao, comentario.cor);
  if (!caixa) return;
  const resolvido = comentario.estado === 'resolvido';
  caixa.querySelector('.rv-alvo-txt').textContent = rotuloCurto(comentario.ancora);
  caixa.querySelector('.rv-lido').textContent = comentario.texto;
  caixa.querySelector('.rv-aviso').hidden = !orfao;
  caixa.querySelector('.rv-incerto').hidden = !(incerto && !orfao);
  const pintar = id => {
    caixa.style.setProperty('--rv-cor', hexDaCor(id));
    if (fio) fio.style.setProperty('--rv-cor', hexDaCor(id));
    try {
      store().atualizar(comentario.id, {
        cor: id
      });
    } catch (err) {
      console.error('[review] store.atualizar falhou.', err);
    }
    comentario.cor = id;
    corPadrao = id;
    montarCores(caixa, id, pintar);
    renderizarPins({
      manterCard: true
    });
  };
  montarCores(caixa, comentario.cor, pintar);
  const bResolver = caixa.querySelector('.rv-resolver');
  bResolver.textContent = resolvido ? '↺' : '✓';
  bResolver.title = resolvido ? 'Reabrir' : 'Resolver';
  bResolver.addEventListener('click', () => {
    try {
      resolvido ? store().reabrir(comentario.id) : store().resolver(comentario.id);
    } catch (err) {
      console.error('[review] store falhou ao mudar o estado.', err);
    }
    fecharCard();
    renderizarPins();
  });
  caixa.querySelector('.rv-editar').addEventListener('click', () => {
    abrirEdicao(comentario, el, d, orfao);
  });
  caixa.querySelector('.rv-excluir').addEventListener('click', () => {
    try {
      store().excluir(comentario.id);
    } catch (err) {
      console.error('[review] store.excluir falhou.', err);
    }
    fecharCard();
    renderizarPins();
  });
  caixa.querySelector('.rv-copiar').addEventListener('click', () => copiarAncora(comentario.ancora));
}
function abrirEdicao(comentario, el, d, orfao) {
  const caixa = abrirCard(RV_COMPOR, el, d, orfao, comentario.cor);
  if (!caixa) return;
  let corEscolhida = comentario.cor;
  caixa.querySelector('.rv-alvo-txt').textContent = rotuloCurto(comentario.ancora);
  const pintar = id => {
    corEscolhida = id;
    caixa.style.setProperty('--rv-cor', hexDaCor(id));
    if (fio) fio.style.setProperty('--rv-cor', hexDaCor(id));
    montarCores(caixa, id, pintar);
  };
  montarCores(caixa, corEscolhida, pintar);
  const txt = caixa.querySelector('.rv-txt');
  const cancelar = caixa.querySelector('.rv-cancelar');
  txt.value = comentario.texto;
  cancelar.hidden = false;
  txt.addEventListener('input', () => {
    cancelar.hidden = !txt.value.trim();
  });
  const salvar = () => {
    const texto = txt.value.trim();
    if (!texto) {
      txt.focus();
      return;
    }
    try {
      store().atualizar(comentario.id, {
        texto,
        cor: corEscolhida
      });
    } catch (err) {
      console.error('[review] store.atualizar falhou.', err);
    }
    corPadrao = corEscolhida;
    fecharCard();
    renderizarPins();
  };
  caixa.querySelector('.rv-salvar').addEventListener('click', salvar);
  caixa.querySelector('.rv-cancelar').addEventListener('click', fecharCard);
  caixa.querySelector('.rv-copiar').addEventListener('click', () => copiarAncora(comentario.ancora));
  txt.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      salvar();
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      fecharCard();
    }
  });
  txt.focus();
  txt.setSelectionRange(txt.value.length, txt.value.length);
}
function renderizarPins(o) {
  const d = frame.contentDocument;
  if (!d || !prepararCamada()) return;
  if (!(o && o.manterCard) && !card) fecharVao();
  camada.querySelectorAll('.rv-pin, .rv-orfaos').forEach(n => n.remove());
  const todos = todosDaTela();
  let orfaos = null;
  const visiveis = todos.filter(c => c.estado !== 'resolvido' || mostrarResolvidos);
  let trilho = null;
  for (const c of visiveis) {
    const el = resolverAncora(c.ancora, d).el;
    if (!el || !caixaNaCamada(el, d).visivel) continue;
    const preciso = RV_TRILHO + 6;
    let vao = medirVao(el, d);
    if (Math.max(vao.dir, vao.esq) < preciso && !card) {
      abrirVao(d, 'dir', preciso + 6);
      vao = medirVao(el, d);
    }
    const lado = vao.dir >= vao.esq ? 'dir' : 'esq';
    const v0 = d.defaultView ? d.defaultView.scrollX : 0;
    const o2 = origemDaCamada(d);
    trilho = {
      lado,
      x: lado === 'dir' ? vao.palco.dir + v0 - o2.x + 6 : vao.palco.esq + v0 - o2.x - RV_TRILHO + 4
    };
    break;
  }
  todos.forEach((c, i) => {
    const resolvido = c.estado === 'resolvido';
    if (resolvido && !mostrarResolvidos) return;
    const achado = resolverAncora(c.ancora, d);
    const el = achado.el;
    const pin = d.createElement('button');
    pin.type = 'button';
    pin.className = 'rv-pin';
    if (achado.incerto) pin.setAttribute('data-incerto', '1');
    pin.innerHTML = svgBalao(i + 1, hexDaCor(c.cor), resolvido);
    const visivel = el && caixaNaCamada(el, d).visivel;
    if (visivel && trilho) {
      const caixa = caixaNaCamada(el, d);
      pin.style.top = Math.max(0, caixa.top) + 'px';
      pin.style.left = trilho.x + 'px';
      pin.title = (achado.incerto ? 'O texto mudou desde o comentário. Pode ser o elemento errado — confira antes de mudar algo.\n' : '') + rotuloCurto(c.ancora) + ' — ' + c.texto;
      camada.appendChild(pin);
    } else {
      pin.title = 'Elemento não encontrado — ' + c.texto;
      if (!orfaos) {
        orfaos = d.createElement('div');
        orfaos.className = 'rv-orfaos';
        camada.appendChild(orfaos);
      }
      orfaos.appendChild(pin);
    }
    pin.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      if (comentando) modoAncora(false);
      abrirLeitura(c, el, d, !visivel, achado.incerto);
    });
  });
  atualizarBarraReview();
}
let reposicionar = null;
function agendarReposicionamento() {
  if (reposicionar) return;
  reposicionar = setTimeout(() => {
    reposicionar = null;
    renderizarPins({
      manterCard: true
    });
  }, 250);
}
function prepararReview() {
  const d = frame.contentDocument;
  if (!d || !d.head) return;
  d.removeEventListener('keydown', teclaReview);
  d.addEventListener('keydown', teclaReview);
  prepararCamada();
  if (!d.getElementById('__review_anchor')) {
    const el = d.createElement('script');
    el.id = '__review_anchor';
    el.src = url('/review/anchor.js');
    el.onerror = () => renderizarPins();
    el.onload = () => renderizarPins();
    d.head.appendChild(el);
  } else {
    renderizarPins();
  }
  if (pendenteAbrir) {
    const alvo = pendenteAbrir;
    pendenteAbrir = null;
    setTimeout(() => abrirComentarioPorId(alvo), 260);
  }
  if (!d.__reviewObs && d.defaultView) {
    const obs = new MutationObserver(regs => {
      if (regs.every(r => camada && camada.contains(r.target))) return;
      agendarReposicionamento();
    });
    obs.observe(d.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
    d.defaultView.addEventListener('resize', agendarReposicionamento);
    d.__reviewObs = obs;
  }
}
(function carregarStore() {
  const el = document.createElement('script');
  el.src = url('/review/store.js');
  el.onload = () => {
    if (atual) renderizarPins();
  };
  el.onerror = () => console.warn('[review] /review/store.js não encontrado — stub local no ar.');
  document.head.appendChild(el);
})();
function teclaReview(e) {
  const alvo = e.target || {};
  const digitando = /^(INPUT|TEXTAREA)$/.test(alvo.tagName || '') || alvo.isContentEditable;
  if (e.key === 'Escape' && (comentando || card || listaAberta)) {
    e.preventDefault();
    if (card) fecharCard();else if (listaAberta) abrirLista(false);else modoAncora(false);
    return true;
  }
  if ((e.key === 'c' || e.key === 'C') && !digitando && !e.metaKey && !e.ctrlKey && !e.altKey) {
    e.preventDefault();
    modoAncora(!comentando);
    return true;
  }
  return false;
}
function miraNoIframe(on) {
  const d = frame.contentDocument;
  if (!d || !d.head) return;
  let el = d.getElementById('__review_mira');
  if (on) {
    if (!el) {
      el = d.createElement('style');
      el.id = '__review_mira';
      d.head.appendChild(el);
    }
    el.textContent = REVIEW_MIRA_CSS;
  } else if (el) {
    el.remove();
  }
}
function naCamada(no) {
  return !!(no && no.closest && no.closest('#__review_layer'));
}
function engolirReview(e) {
  if (naCamada(e.target)) return;
  e.preventDefault();
  e.stopPropagation();
}
function moverReview(e) {
  const d = frame.contentDocument;
  if (!d) return;
  if (naCamada(e.target)) return;
  const el = d.elementFromPoint(e.clientX, e.clientY);
  if (!el || naCamada(el) || el === alvoDaMira) return;
  alvoDaMira = el;
  desenharMira(el, d);
}
function cliqueReview(e) {
  if (naCamada(e.target)) return;
  e.preventDefault();
  e.stopPropagation();
  const d = frame.contentDocument;
  const el = d && d.elementFromPoint(e.clientX, e.clientY) || e.target;
  modoAncora(false);
  if (!el || !d) return;
  const ancora = criarAncora(el, d);
  if (!ancora) {
    console.warn('[review] não consegui ancorar este elemento.');
    return;
  }
  abrirComposer(el, d, ancora);
}
function modoAncora(on) {
  const d = frame.contentDocument;
  comentando = !!on && !!d;
  if (comentando) {
    fecharCard();
    abrirLista(false);
  } else apagarMira();
  miraNoIframe(comentando);
  if (comentarBtn) {
    comentarBtn.setAttribute('aria-pressed', comentando ? 'true' : 'false');
    comentarBtn.title = comentando ? 'Sair do modo comentário (Esc)' : 'Comentários de todas as telas';
  }
  if (!d) return;
  const fn = comentando ? 'addEventListener' : 'removeEventListener';
  d[fn]('mousemove', moverReview, true);
  d[fn]('mousedown', engolirReview, true);
  d[fn]('mouseup', engolirReview, true);
  d[fn]('click', cliqueReview, true);
}
let listaAberta = false;
let pendenteAbrir = null;
function comentariosPorTela() {
  const grupos = [];
  for (const t of telas) {
    let todos = [];
    try {
      todos = store().listar(t.id, {
        incluirResolvidos: true
      }) || [];
    } catch (err) {
      console.error('[review] store.listar falhou em ' + t.id, err);
    }
    if (!todos.length) continue;
    const itens = todos.map((c, i) => ({
      c,
      n: i + 1
    })).filter(x => mostrarResolvidos || x.c.estado !== 'resolvido');
    if (itens.length) grupos.push({
      tela: t,
      itens
    });
  }
  return grupos;
}
function totaisDoCatalogo() {
  let abertos = 0;
  let resolvidos = 0;
  for (const t of telas) {
    try {
      const n = store().contar(t.id) || {};
      abertos += n.abertos || 0;
      resolvidos += n.resolvidos || 0;
    } catch (err) {
      console.error('[review] store.contar falhou em ' + t.id, err);
    }
  }
  return {
    abertos,
    resolvidos
  };
}
function montarLista() {
  listaRolo.textContent = '';
  const grupos = comentariosPorTela();
  if (!grupos.length) {
    const vazio = document.createElement('div');
    vazio.className = 'rvlist-vazio';
    const n = totaisDoCatalogo();
    vazio.textContent = !mostrarResolvidos && n.resolvidos ? `Nada em aberto — ${n.resolvidos} ${n.resolvidos === 1 ? 'resolvido' : 'resolvidos'}.` : 'Nenhum comentário em nenhuma tela.';
    listaRolo.appendChild(vazio);
    return;
  }
  for (const g of grupos) {
    const cab = document.createElement('div');
    cab.className = 'rvlist-tela';
    cab.textContent = g.tela.titulo || g.tela.id;
    listaRolo.appendChild(cab);
    for (const {
      c,
      n
    } of g.itens) {
      const resolvido = c.estado === 'resolvido';
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'rvlist-item';
      if (resolvido) b.setAttribute('data-resolvido', '1');
      const hex = hexDaCor(c.cor);
      const bolha = document.createElement('span');
      bolha.className = 'rvlist-bolha';
      bolha.style.background = resolvido ? 'transparent' : hex;
      bolha.style.color = resolvido ? '#8a8578' : corLegivel(hex);
      bolha.style.boxShadow = resolvido ? 'inset 0 0 0 1.5px #c9c4b8' : 'none';
      bolha.textContent = String(n);
      const corpo = document.createElement('span');
      corpo.className = 'rvlist-corpo';
      const txt = document.createElement('span');
      txt.className = 'rvlist-txt';
      txt.textContent = c.texto;
      const alvo = document.createElement('span');
      alvo.className = 'rvlist-alvo';
      alvo.textContent = rotuloCurto(c.ancora);
      corpo.append(txt, alvo);
      b.append(bolha, corpo);
      b.title = c.texto;
      b.addEventListener('click', () => irParaComentario(g.tela.id, c.id));
      listaRolo.appendChild(b);
    }
  }
}
function irParaComentario(telaId, comentarioId) {
  abrirLista(false);
  if (telaId === telaAtual()) {
    abrirComentarioPorId(comentarioId);
    return;
  }
  pendenteAbrir = comentarioId;
  abrir(telaId);
}
function abrirComentarioPorId(id) {
  const d = frame.contentDocument;
  if (!d) return;
  const c = todosDaTela().find(x => x.id === id);
  if (!c) return;
  if (c.estado === 'resolvido' && !mostrarResolvidos) {
    mostrarResolvidos = true;
    renderizarPins();
  }
  const achado = resolverAncora(c.ancora, d);
  const el = achado.el;
  const visivel = el && caixaNaCamada(el, d).visivel;
  if (visivel && el.scrollIntoView) el.scrollIntoView({
    block: 'center',
    behavior: 'smooth'
  });
  abrirLeitura(c, el, d, !visivel, achado.incerto);
}
function posicionarLista() {
  if (!comentarBtn) return;
  const b = comentarBtn.getBoundingClientRect();
  const m = listaEl.offsetParent ? listaEl.offsetParent.getBoundingClientRect() : {
    left: 0,
    top: 0
  };
  const larg = listaEl.offsetWidth || 320;
  const dir = Math.max(8, Math.min(b.left - m.left, window.innerWidth - m.left - larg - 8));
  listaEl.style.left = dir + 'px';
  listaEl.style.top = b.bottom - m.top + 6 + 'px';
}
function abrirLista(on) {
  listaAberta = !!on;
  listaEl.hidden = !listaAberta;
  if (listaAberta) {
    montarLista();
    posicionarLista();
  }
}
function atualizarBarraReview() {
  if (!comentarBtn) return;
  let n = {
    abertos: 0,
    resolvidos: 0
  };
  try {
    n = store().contar(telaAtual()) || n;
  } catch (err) {
    console.error('[review] store.contar falhou.', err);
  }
  rotulo(comentarBtn).textContent = n.abertos ? `Comentários ${n.abertos}` : 'Comentários';
  if (resolvidosBtn) {
    resolvidosBtn.hidden = !n.resolvidos;
    resolvidosBtn.textContent = `Resolvidos · ${n.resolvidos}`;
    resolvidosBtn.setAttribute('aria-pressed', mostrarResolvidos ? 'true' : 'false');
  }
  if (exportarBtn) exportarBtn.hidden = !(n.abertos + n.resolvidos);
}
function avisoNaBarra(botao, texto) {
  if (!botao) return;
  const el = rotulo(botao);
  const antes = el.textContent;
  el.textContent = texto;
  setTimeout(() => {
    if (botao === comentarBtn || botao === resolvidosBtn) atualizarBarraReview();else el.textContent = antes;
  }, 1400);
}
async function copiarAncora(ancora) {
  const texto = rotuloCompleto(ancora);
  try {
    await navigator.clipboard.writeText(texto);
    avisoNaBarra(comentarBtn, 'Endereço copiado');
  } catch {
    window.prompt('Não deu para copiar aqui. Selecione o texto e copie.', texto);
  }
}
function estadoDasAncoras() {
  const d = frame.contentDocument;
  const orfaos = [];
  const incertos = [];
  if (!d) return {
    orfaos,
    incertos
  };
  for (const c of todosDaTela()) {
    const achado = resolverAncora(c.ancora, d);
    if (!(achado.el && caixaNaCamada(achado.el, d).visivel)) orfaos.push(c.id);else if (achado.incerto) incertos.push(c.id);
  }
  return {
    orfaos,
    incertos
  };
}
async function exportarReview() {
  let md = '';
  try {
    const estado = estadoDasAncoras();
    md = store().exportarMarkdown(telaAtual(), {
      arquivo: arquivoAtual(),
      titulo: atual && atual.titulo || telaAtual(),
      orfaos: estado.orfaos,
      incertos: estado.incertos
    }) || '';
  } catch (err) {
    console.error('[review] store.exportarMarkdown falhou.', err);
    return;
  }
  if (!md) {
    avisoNaBarra(exportarBtn, 'Nada para exportar nesta tela');
    return;
  }
  try {
    const blob = new Blob([md], {
      type: 'text/markdown;charset=utf-8'
    });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `review-${telaAtual() || 'tela'}.md`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  } catch (err) {
    console.error('[review] não consegui gerar o .md.', err);
  }
  try {
    await navigator.clipboard.writeText(md);
    avisoNaBarra(exportarBtn, 'Review copiado');
  } catch {
    window.prompt('Não deu para copiar aqui. Selecione o texto e copie.', md);
  }
}
function idDoHash() {
  const raw = location.hash.slice(1);
  if (!raw) return null;
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}
const normalizarId = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
function resolverId(raw) {
  if (!raw || !catalogo) return null;
  const todas = catalogo.produtos.flatMap(p => p.telas);
  const exata = todas.find(t => t.id === raw);
  if (exata) return exata.id;
  const alvo = normalizarId(raw);
  const parecida = todas.find(t => normalizarId(t.id) === alvo);
  return parecida ? parecida.id : null;
}
window.addEventListener('hashchange', () => {
  const id = resolverId(idDoHash());
  if (id && id !== atual?.id) abrir(id);else if (id && idDoHash() !== id) history.replaceState(null, '', '#' + encodeURIComponent(id));
});
fetch(BASE + 'catalog.json?v=' + VERSAO).then(r => r.json()).then(c => {
  catalogo = c;
  produtoFiltrado = PRODUTO_FILTRO ? c.produtos.find(p => p.id === PRODUTO_FILTRO) || null : null;
  if (produtoFiltrado) {
    const aviso = document.getElementById('filtro-produto');
    aviso.hidden = false;
    aviso.textContent = 'Só ' + produtoFiltrado.nome + '. ';
    const tudo = document.createElement('a');
    tudo.href = location.pathname + location.hash;
    tudo.textContent = 'Ver tudo';
    aviso.appendChild(tudo);
  }
  if (TIPO_FILTRO === 'canvas') {
    document.querySelector('.marca-longa').textContent = 'Canvia';
    document.querySelector('.marca-curta').textContent = 'cv';
  }
  if (TIPO_FILTRO === 'canvas' && !produtoFiltrado) {
    const aviso = document.getElementById('filtro-produto');
    aviso.hidden = false;
    aviso.textContent = 'Só os canvas. ';
    const tudo = document.createElement('a');
    tudo.href = location.pathname + location.hash;
    tudo.textContent = 'Ver tudo';
    aviso.appendChild(tudo);
  }
  montar('');
  let id = resolverId(idDoHash());
  if (produtoFiltrado && !produtoFiltrado.telas.some(t => t.id === id)) id = produtoFiltrado.telas[0].id;
  if (TIPO_FILTRO) {
    const doTipo = c.produtos.flatMap(p => p.telas).filter(soTipo);
    if (doTipo.length && !doTipo.some(t => t.id === id)) id = doTipo[0].id;
  }
  abrir(id || 'fluxo-ctps');
}).catch(err => {
  nav.innerHTML = '<div class="vazio">Não consegui carregar o <code>catalog.json</code>. ' + 'Rode pelo <code>npm run dev</code>: por <code>file://</code> o fetch é bloqueado.</div>';
  console.error(err);
});