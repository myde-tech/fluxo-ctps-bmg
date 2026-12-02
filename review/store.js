(function () {
  'use strict';

  var CHAVE_V1 = 'canvia:review:v1';
  var CHAVE_V2 = 'canvia:review:v2';
  var CORES = [{
    id: 'azul',
    nome: 'Azul',
    hex: '#1D6FD0'
  }, {
    id: 'roxo',
    nome: 'Roxo',
    hex: '#6D28D9'
  }, {
    id: 'rosa',
    nome: 'Rosa',
    hex: '#C2185B'
  }, {
    id: 'ambar',
    nome: 'Âmbar',
    hex: '#B45309'
  }, {
    id: 'verde',
    nome: 'Verde',
    hex: '#047857'
  }];
  var COR_PADRAO = CORES[0].id;
  var memoria = null;
  function agora() {
    return new Date().toISOString();
  }
  function novoId() {
    return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }
  function corValida(id) {
    for (var i = 0; i < CORES.length; i++) if (CORES[i].id === id) return id;
    return null;
  }
  function tempoDe(valor) {
    if (typeof valor === 'number' && isFinite(valor)) return valor;
    var t = Date.parse(valor);
    return isNaN(t) ? 0 : t;
  }
  function clonar(c) {
    try {
      return JSON.parse(JSON.stringify(c));
    } catch (e) {
      return null;
    }
  }
  function lerChave(chave) {
    try {
      var cru = window.localStorage.getItem(chave);
      return cru ? JSON.parse(cru) : null;
    } catch (e) {
      return null;
    }
  }
  function comoLista(bruto) {
    if (!bruto) return [];
    if (Array.isArray(bruto)) return bruto.slice();
    if (Array.isArray(bruto.comentarios)) return bruto.comentarios.slice();
    if (typeof bruto === 'object') {
      var out = [];
      for (var k in bruto) {
        if (Object.prototype.hasOwnProperty.call(bruto, k) && bruto[k] && typeof bruto[k] === 'object') {
          var item = bruto[k];
          if (!item.id) item.id = k;
          out.push(item);
        }
      }
      return out;
    }
    return [];
  }
  function migrar(bruto) {
    if (!bruto || typeof bruto !== 'object') return null;
    var criadoEm = bruto.criadoEm || bruto.criado_em || agora();
    var resolvido = bruto.estado === 'resolvido';
    return {
      id: String(bruto.id || novoId()),
      tela: bruto.tela == null ? null : String(bruto.tela),
      arquivo: bruto.arquivo == null ? null : String(bruto.arquivo),
      ancora: bruto.ancora || null,
      texto: typeof bruto.texto === 'string' ? bruto.texto : '',
      cor: corValida(bruto.cor) || COR_PADRAO,
      estado: resolvido ? 'resolvido' : 'aberto',
      criadoEm: criadoEm,
      atualizadoEm: bruto.atualizadoEm || criadoEm,
      resolvidoEm: resolvido ? bruto.resolvidoEm || criadoEm : null
    };
  }
  function ordenar(lista) {
    return lista.sort(function (a, b) {
      return tempoDe(a.criadoEm) - tempoDe(b.criadoEm);
    });
  }
  var escritaFalhou = false;
  function salvar() {
    try {
      window.localStorage.setItem(CHAVE_V2, JSON.stringify(memoria));
      escritaFalhou = false;
      return true;
    } catch (e) {
      escritaFalhou = true;
      return false;
    }
  }
  function carregar() {
    if (memoria) return memoria;
    var lista = [];
    var vistos = {};
    var i, c;
    var v2 = comoLista(lerChave(CHAVE_V2));
    for (i = 0; i < v2.length; i++) {
      c = migrar(v2[i]);
      if (c && !vistos[c.id]) {
        vistos[c.id] = 1;
        lista.push(c);
      }
    }
    var migrou = false;
    var v1 = comoLista(lerChave(CHAVE_V1));
    for (i = 0; i < v1.length; i++) {
      c = migrar(v1[i]);
      if (c && !vistos[c.id]) {
        vistos[c.id] = 1;
        lista.push(c);
        migrou = true;
      }
    }
    memoria = ordenar(lista);
    if (migrou) salvar();
    return memoria;
  }
  function recarregar() {
    if (escritaFalhou) return false;
    memoria = null;
    return true;
  }
  try {
    window.addEventListener('storage', function (e) {
      if (e && e.key && e.key !== CHAVE_V2 && e.key !== CHAVE_V1) return;
      recarregar();
    });
  } catch (e) {}
  function acharPorId(id) {
    var lista = carregar();
    for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i];
    return null;
  }
  function daTela(tela) {
    var lista = carregar();
    if (tela == null || tela === '') return lista.slice();
    var out = [];
    for (var i = 0; i < lista.length; i++) if (lista[i].tela === tela) out.push(lista[i]);
    return out;
  }
  function listar(tela, opcoes) {
    var incluirResolvidos = !!(opcoes && opcoes.incluirResolvidos);
    var out = [];
    var lista = daTela(tela);
    for (var i = 0; i < lista.length; i++) {
      if (!incluirResolvidos && lista[i].estado === 'resolvido') continue;
      var copia = clonar(lista[i]);
      if (copia) out.push(copia);
    }
    return out;
  }
  function criar(dados) {
    var d = dados || {};
    var t = agora();
    var novo = {
      id: novoId(),
      tela: d.tela == null ? null : String(d.tela),
      arquivo: d.arquivo == null ? null : String(d.arquivo),
      ancora: d.ancora || null,
      texto: typeof d.texto === 'string' ? d.texto : '',
      cor: corValida(d.cor) || COR_PADRAO,
      estado: 'aberto',
      criadoEm: t,
      atualizadoEm: t,
      resolvidoEm: null
    };
    carregar().push(novo);
    salvar();
    return clonar(novo);
  }
  function atualizar(id, campos) {
    var c = acharPorId(id);
    if (!c) return null;
    var f = campos || {};
    if (typeof f.texto === 'string') c.texto = f.texto;
    var cor = corValida(f.cor);
    if (cor) c.cor = cor;
    c.atualizadoEm = agora();
    salvar();
    return clonar(c);
  }
  function resolver(id) {
    var c = acharPorId(id);
    if (!c) return null;
    if (c.estado !== 'resolvido') {
      c.estado = 'resolvido';
      c.resolvidoEm = agora();
      c.atualizadoEm = c.resolvidoEm;
      salvar();
    }
    return clonar(c);
  }
  function reabrir(id) {
    var c = acharPorId(id);
    if (!c) return null;
    if (c.estado !== 'aberto') {
      c.estado = 'aberto';
      c.resolvidoEm = null;
      c.atualizadoEm = agora();
      salvar();
    }
    return clonar(c);
  }
  function excluir(id) {
    var lista = carregar();
    for (var i = 0; i < lista.length; i++) {
      if (lista[i].id === id) {
        lista.splice(i, 1);
        salvar();
        return true;
      }
    }
    return false;
  }
  function contar(tela) {
    var lista = daTela(tela);
    var abertos = 0;
    var resolvidos = 0;
    for (var i = 0; i < lista.length; i++) {
      if (lista[i].estado === 'resolvido') resolvidos++;else abertos++;
    }
    return {
      abertos: abertos,
      resolvidos: resolvidos
    };
  }
  function comHtml(nome) {
    var base = String(nome).split('?')[0].split('#')[0];
    base = base.slice(base.lastIndexOf('/') + 1);
    try {
      base = decodeURIComponent(base);
    } catch (e) {}
    if (!base) base = String(nome);
    return /\.html$/i.test(base) ? base : base + '.html';
  }
  function rotuloDe(ancora, arquivo) {
    if (window.__reviewAnchor && typeof window.__reviewAnchor.rotulo === 'function') {
      return window.__reviewAnchor.rotulo(ancora, arquivo);
    }
    if (!ancora) return '';
    var partes = [];
    if (arquivo) partes.push(comHtml(String(arquivo)));
    partes.push('"' + (ancora.tela || '') + '"');
    partes.push(ancora.tag || '');
    partes.push('"' + (ancora.texto || '') + '"');
    return partes.join(' > ');
  }
  function dataBr(valor) {
    var t = valor ? tempoDe(valor) : Date.now();
    var d = new Date(t || Date.now());
    var p = function (n) {
      return (n < 10 ? '0' : '') + n;
    };
    return p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear();
  }
  function plural(n, um, muitos) {
    return n + ' ' + (n === 1 ? um : muitos);
  }
  var MAX_TEXTO_CURTO = 48;
  function rotuloCurto(ancora) {
    if (!ancora) return '?';
    var texto = String(ancora.texto || '');
    if (texto.length > MAX_TEXTO_CURTO) texto = texto.slice(0, MAX_TEXTO_CURTO).replace(/\s+$/, '') + '…';
    var alvo = (ancora.tag || '?') + ' "' + texto + '"';
    if (ancora.deslocamento && ancora.deslocamento.tag) {
      return ancora.deslocamento.tag + ' · em ' + alvo;
    }
    return alvo;
  }
  function cabecalhoDaEntrada(c, numero, arquivo, marca) {
    var titulo = '### ' + numero + ' · ' + rotuloCurto(c.ancora);
    if (marca === 'orfao') titulo += ' — elemento não encontrado';else if (marca === 'incerto') titulo += ' — confira se é este elemento';else if (c.estado === 'resolvido') titulo += ' — resolvido em ' + dataBr(c.resolvidoEm);
    var linhas = [titulo];
    var rot = rotuloDe(c.ancora, arquivo);
    if (rot) linhas.push('`' + rot + '`');
    linhas.push('');
    linhas.push(c.texto && c.texto.trim() ? c.texto.trim() : '_sem texto_');
    return linhas.join('\n');
  }
  function estaNaLista(lista, id) {
    if (!lista) return false;
    if (typeof lista.indexOf === 'function') return lista.indexOf(id) !== -1;
    return !!lista[id];
  }
  function marcaDe(o, id) {
    if (estaNaLista(o.orfaos, id)) return 'orfao';
    if (estaNaLista(o.incertos, id)) return 'incerto';
    return null;
  }
  function exportarMarkdown(tela, opcoes) {
    var o = opcoes || {};
    var lista = daTela(tela);
    var arquivo = o.arquivo || lista[0] && lista[0].arquivo || null;
    var titulo = o.titulo || tela || (arquivo ? comHtml(String(arquivo)) : 'sem tela');
    var abertos = [];
    var resolvidos = [];
    for (var i = 0; i < lista.length; i++) {
      var item = {
        c: lista[i],
        n: i + 1
      };
      if (lista[i].estado === 'resolvido') resolvidos.push(item);else abertos.push(item);
    }
    var out = [];
    out.push('# Review — ' + titulo);
    out.push([arquivo ? '`' + comHtml(String(arquivo)) + '`' : null, abertos.length ? plural(abertos.length, 'aberto', 'abertos') : null, resolvidos.length ? plural(resolvidos.length, 'resolvido', 'resolvidos') : null, 'exportado em ' + dataBr(null)].filter(Boolean).join(' · '));
    if (!lista.length) {
      out.push('');
      out.push('Nenhum comentário nesta tela.');
      return out.join('\n') + '\n';
    }
    var bloco = function (rotuloSecao, itens) {
      if (!itens.length) return;
      out.push('');
      out.push('## ' + rotuloSecao);
      for (var j = 0; j < itens.length; j++) {
        out.push('');
        out.push(cabecalhoDaEntrada(itens[j].c, itens[j].n, arquivo, marcaDe(o, itens[j].c.id)));
      }
    };
    bloco('Abertos', abertos);
    bloco('Resolvidos', resolvidos);
    return out.join('\n') + '\n';
  }
  window.__reviewStore = {
    CORES: CORES,
    listar: listar,
    criar: criar,
    atualizar: atualizar,
    resolver: resolver,
    reabrir: reabrir,
    excluir: excluir,
    contar: contar,
    exportarMarkdown: exportarMarkdown,
    recarregar: recarregar
  };
})();