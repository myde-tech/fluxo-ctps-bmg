(function () {
  'use strict';

  var VERSAO = 1;
  var MAX_TEXTO = 80;
  var ATTR_TELA = 'data-screen-label';
  function normalizarTexto(bruto) {
    if (!bruto) return '';
    var t = String(bruto).replace(/\s+/g, ' ').trim();
    return t.length > MAX_TEXTO ? t.slice(0, MAX_TEXTO) : t;
  }
  function ehElemento(no) {
    return !!no && no.nodeType === 1;
  }
  function textoDe(el) {
    return normalizarTexto(el && el.textContent);
  }
  function papelDe(el) {
    return el.getAttribute('role') || el.getAttribute('aria-label') || null;
  }
  function acharRaizDaTela(el) {
    var atual = el;
    while (ehElemento(atual)) {
      if (atual.hasAttribute(ATTR_TELA)) return atual;
      atual = atual.parentElement;
    }
    return null;
  }
  function indiceEntreIrmaos(el) {
    var i = 1;
    var irmao = el.previousElementSibling;
    while (irmao) {
      i++;
      irmao = irmao.previousElementSibling;
    }
    return i;
  }
  function segmento(el) {
    return el.tagName.toLowerCase() + ':nth-child(' + indiceEntreIrmaos(el) + ')';
  }
  function caminhoEntre(de, ate) {
    var partes = [];
    var atual = ate;
    while (ehElemento(atual) && atual !== de) {
      partes.unshift(segmento(atual));
      atual = atual.parentElement;
    }
    return partes.join(' > ');
  }
  function subirAteTexto(el, limite) {
    var atual = el;
    while (ehElemento(atual)) {
      if (textoDe(atual)) return atual;
      if (atual === limite) return null;
      atual = atual.parentElement;
    }
    return null;
  }
  function criar(el, doc, telaFallback) {
    if (!ehElemento(el)) return null;
    var documento = doc || el.ownerDocument || null;
    var raizTela = acharRaizDaTela(el);
    var tela = raizTela ? raizTela.getAttribute(ATTR_TELA) : telaFallback || null;
    if (!tela) return null;
    var raiz = raizTela || documento && documento.body || null;
    if (!raiz || el !== raiz && !raiz.contains(el)) return null;
    var alvo = textoDe(el) ? el : subirAteTexto(el, raiz);
    if (!alvo) return null;
    var deslocamento = alvo === el ? null : {
      caminho: caminhoEntre(alvo, el),
      tag: el.tagName.toLowerCase(),
      papel: papelDe(el),
      indice: indiceEntreIrmaos(el)
    };
    return {
      tela: tela,
      texto: textoDe(alvo),
      tag: alvo.tagName.toLowerCase(),
      papel: papelDe(alvo),
      caminho: caminhoEntre(raiz, alvo),
      deslocamento: deslocamento,
      v: VERSAO
    };
  }
  function rotulo(ancora, arquivo) {
    if (!ancora) return '';
    var partes = [];
    if (arquivo) {
      var nome = String(arquivo);
      partes.push(/\.html$/i.test(nome) ? nome : nome + '.html');
    }
    partes.push('"' + (ancora.tela || '') + '"');
    partes.push(ancora.tag || '');
    partes.push('"' + (ancora.texto || '') + '"');
    return partes.join(' > ');
  }
  function acharRaizPorRotulo(doc, tela, telaFallback) {
    if (!doc || !tela) return null;
    var lista = doc.querySelectorAll('[' + ATTR_TELA + ']');
    for (var i = 0; i < lista.length; i++) {
      if (lista[i].getAttribute(ATTR_TELA) === tela) return lista[i];
    }
    return telaFallback && telaFallback === tela && doc.body || null;
  }
  function porCaminho(raiz, caminho) {
    if (!raiz || !caminho) return null;
    try {
      return raiz.querySelector(':scope > ' + caminho);
    } catch (e) {
      return null;
    }
  }
  function profundidade(el, raiz) {
    var n = 0;
    var atual = el;
    while (ehElemento(atual) && atual !== raiz) {
      n++;
      atual = atual.parentElement;
    }
    return n;
  }
  function resolverComo(ancora, doc, telaFallback) {
    if (!ancora || !ancora.texto) return null;
    var documento = doc || document;
    var raiz = acharRaizPorRotulo(documento, ancora.tela, telaFallback);
    if (!raiz) return null;
    var doCaminho = porCaminho(raiz, ancora.caminho);
    var melhor = null;
    var melhorNota = -1;
    var melhorProf = -1;
    var todos = raiz.querySelectorAll('*');
    for (var i = -1; i < todos.length; i++) {
      var el = i < 0 ? raiz : todos[i];
      if (textoDe(el) !== ancora.texto) continue;
      var nota = 0;
      if (el.tagName.toLowerCase() === ancora.tag) nota += 2;
      if (ancora.papel && papelDe(el) === ancora.papel) nota += 1;
      if (doCaminho && el === doCaminho) nota += 1;
      var prof = profundidade(el, raiz);
      if (nota > melhorNota || nota === melhorNota && prof > melhorProf) {
        melhor = el;
        melhorNota = nota;
        melhorProf = prof;
      }
    }
    var por = melhor ? 'texto' : 'caminho';
    if (!melhor) melhor = doCaminho;
    if (!melhor) return null;
    if (ancora.deslocamento) {
      var filho = porCaminho(melhor, ancora.deslocamento.caminho);
      if (filho) return {
        el: filho,
        por: por
      };
    }
    return {
      el: melhor,
      por: por
    };
  }
  function resolver(ancora, doc, telaFallback) {
    var r = resolverComo(ancora, doc, telaFallback);
    return r ? r.el : null;
  }
  window.__reviewAnchor = {
    criar: criar,
    rotulo: rotulo,
    resolver: resolver,
    resolverComo: resolverComo
  };
})();