const {
  useState: useStateMP,
  useEffect: useEffectMP
} = React;
const MP_PROPOSTAS = [{
  id: 'p-2026-001',
  status: 'AGUARDANDO_ASSINATURA',
  bank: 'Banco C6',
  logo: 'assets/banco-c6.svg',
  valor: 3240,
  parcela: 189.50,
  prazo: 24,
  tax: '1,89% a.m.',
  cet: '27,84%',
  firstDue: '10/06/2026',
  createdAt: '24/04/2026',
  createdTime: '14:32',
  expiresAt: '01/05/2026',
  formalizacaoLink: 'https://formalizacao.exemplo/c6/p-2026-001'
}, {
  id: 'p-2026-004',
  statusCru: 'PROCESSANDO',
  bank: 'Banco BMG',
  logo: 'assets/banco-bmg.png',
  valor: 3600,
  parcela: 198.70,
  prazo: 24,
  tax: '1,97% a.m.',
  cet: '28,40%',
  firstDue: '10/07/2026',
  createdAt: '24/04/2026',
  createdTime: '13:05'
}, {
  id: 'p-2026-005',
  statusCru: 'AVERBADO',
  bank: 'Facta',
  logo: 'assets/banco-facta.svg',
  valor: 5200,
  parcela: 268.90,
  prazo: 24,
  tax: '1,92% a.m.',
  cet: '27,60%',
  firstDue: '10/07/2026',
  createdAt: '23/04/2026',
  createdTime: '17:41'
}, {
  id: 'p-2026-002',
  status: 'EM_ANALISE',
  bank: 'Facta',
  logo: 'assets/banco-facta.svg',
  valor: 2800,
  parcela: 172.30,
  prazo: 18,
  tax: '2,08% a.m.',
  cet: '29,12%',
  firstDue: '10/06/2026',
  createdAt: '24/04/2026',
  createdTime: '09:15'
}, {
  id: 'p-2025-014',
  status: 'PAGO',
  bank: 'Paraná Banco',
  logo: 'assets/banco-parana.svg',
  valor: 4500,
  parcela: 215.40,
  prazo: 24,
  tax: '1,95% a.m.',
  cet: '28,04%',
  firstDue: '10/12/2025',
  createdAt: '04/11/2025',
  createdTime: '16:48',
  parcelasPagas: 5
}, {
  id: 'p-2025-008',
  status: 'REPROVADO',
  bank: 'Banco BMG',
  logo: 'assets/banco-bmg.png',
  valor: 5000,
  parcela: 248.10,
  prazo: 24,
  tax: '2,15% a.m.',
  cet: '30,12%',
  createdAt: '12/08/2025',
  createdTime: '11:07',
  declineReason: 'Margem consignável insuficiente.'
}];
const MP_STATUS = {
  AGUARDANDO_ASSINATURA: {
    label: 'Aguardando Assinatura',
    short: 'Pendente',
    bg: 'var(--warning-bg)',
    fg: 'var(--warning-fg)',
    border: 'var(--warning-border)',
    cta: 'Assinar Proposta',
    cardCta: 'Assinar Proposta',
    primary: true,
    ctaIcon: 'external',
    comunicado: 'whatsapp'
  },
  PROCESSANDO: {
    label: 'Processando',
    short: 'Processando',
    bg: 'var(--info-bg)',
    fg: 'var(--info-fg)',
    border: 'var(--info-border)',
    cta: null,
    cardCta: null,
    comunicado: 'whatsapp'
  },
  EM_ANALISE: {
    label: 'Em Análise',
    short: 'Em análise',
    bg: 'var(--info-bg)',
    fg: 'var(--info-fg)',
    border: 'var(--info-border)',
    cta: null,
    cardCta: null,
    comunicado: 'whatsapp'
  },
  ANALISE_PROMOTORA: {
    label: 'Em Análise',
    short: 'Em análise',
    bg: 'var(--info-bg)',
    fg: 'var(--info-fg)',
    border: 'var(--info-border)',
    cta: null,
    cardCta: null,
    comunicado: 'whatsapp'
  },
  REAPRESENTACAO: {
    label: 'Reapresentação de Dados Bancários',
    short: 'Reapresentação',
    bg: 'var(--warning-bg)',
    fg: 'var(--warning-fg)',
    border: 'var(--warning-border)',
    cta: 'Revisar dados bancários',
    cardCta: 'Revisar dados bancários',
    primary: true,
    ctaIcon: 'pencil',
    comunicado: 'whatsapp',
    alerta: {
      tom: 'warning',
      titulo: 'Não conseguimos usar a conta informada',
      texto: 'Revise os dados. Se estiverem corretos, tente outra conta bancária.'
    }
  },
  CORRIGIR_DADOS_BANCARIOS: {
    label: 'Reapresentação de Dados Bancários',
    short: 'Corrigir dados',
    bg: 'var(--warning-bg)',
    fg: 'var(--warning-fg)',
    border: 'var(--warning-border)',
    cta: 'Revisar dados bancários',
    cardCta: 'Revisar dados bancários',
    primary: true,
    ctaIcon: 'pencil',
    comunicado: 'whatsapp',
    alerta: {
      tom: 'warning',
      titulo: 'A agência informada não corresponde ao banco selecionado',
      texto: 'Revise os dados bancários ou informe outra conta para receber o valor.'
    }
  },
  REENVIAR_DOCUMENTO: {
    label: 'Reenviar Documento',
    short: 'Reenviar doc.',
    bg: 'var(--warning-bg)',
    fg: 'var(--warning-fg)',
    border: 'var(--warning-border)',
    cta: null,
    cardCta: null,
    comunicado: 'whatsapp'
  },
  REASSINATURA_NECESSARIA: {
    label: 'Reassinatura Necessária',
    short: 'Reassinar',
    bg: 'var(--warning-bg)',
    fg: 'var(--warning-fg)',
    border: 'var(--warning-border)',
    cta: 'Assinar Proposta',
    cardCta: 'Assinar Proposta',
    primary: true,
    ctaIcon: 'external',
    comunicado: 'whatsapp'
  },
  PENDENCIA: {
    label: 'Pendência',
    short: 'Pendência',
    bg: 'var(--warning-bg)',
    fg: 'var(--warning-fg)',
    border: 'var(--warning-border)',
    cta: null,
    cardCta: null,
    comunicado: 'whatsapp'
  },
  AGUARDANDO_PAGAMENTO: {
    label: 'Aguardando Pagamento',
    short: 'Aguard. pagamento',
    bg: 'var(--success-bg)',
    fg: 'var(--success-fg)',
    border: 'var(--success-border)',
    cta: null,
    cardCta: null,
    comunicado: 'whatsapp'
  },
  PAGO: {
    label: 'Pago',
    short: 'Pago',
    bg: 'var(--success-bg)',
    fg: 'var(--success-fg)',
    border: 'var(--success-border)',
    cta: null,
    cardCta: null,
    cancelavel: false,
    valorLabel: 'Valor recebido',
    comunicado: 'prazo-pagamento'
  },
  CANCELAMENTO_SOLICITADO: {
    label: 'Cancelamento Solicitado',
    short: 'Cancelamento',
    bg: 'var(--warning-bg)',
    fg: 'var(--warning-fg)',
    border: 'var(--warning-border)',
    cta: null,
    cardCta: null,
    cancelavel: false
  },
  CANCELADO: {
    label: 'Cancelado',
    short: 'Cancelado',
    bg: 'var(--destructive-bg)',
    fg: 'var(--destructive-fg)',
    border: 'var(--destructive-border)',
    cta: null,
    cardCta: null,
    cancelavel: false,
    esmaecido: true
  },
  REPROVADO: {
    label: 'Reprovado',
    short: 'Reprovado',
    bg: 'var(--destructive-bg)',
    fg: 'var(--destructive-fg)',
    border: 'var(--destructive-border)',
    cta: null,
    cardCta: null,
    cancelavel: false,
    esmaecido: true
  }
};
const MP_STATUS_MAP = {
  AGUARDANDO_ASSINATURA: 'AGUARDANDO_ASSINATURA',
  AGUARDANDO_PAGAMENTO: 'AGUARDANDO_PAGAMENTO',
  AGUARDA_AVERBACAO: 'PROCESSANDO',
  ANALISE_PROMOTORA: 'ANALISE_PROMOTORA',
  APROVADO: 'PROCESSANDO',
  AVERBADO: 'PROCESSANDO',
  CANCELADO: 'CANCELADO',
  CANCELAMENTO_SOLICITADO: 'CANCELAMENTO_SOLICITADO',
  CORRIGIR_DADOS_BANCARIOS: 'CORRIGIR_DADOS_BANCARIOS',
  DESAVERBADO: 'CANCELADO',
  EM_ANALISE: 'EM_ANALISE',
  ERRO: 'PROCESSANDO',
  PAGO: 'PAGO',
  PENDENCIA: 'PENDENCIA',
  PROCESSANDO: 'PROCESSANDO',
  REAPRESENTACAO: 'REAPRESENTACAO',
  REASSINATURA_NECESSARIA: 'REASSINATURA_NECESSARIA',
  REENVIAR_DOCUMENTO: 'REENVIAR_DOCUMENTO',
  REENVIO_DOCUMENTO_APRESENTADO: 'EM_ANALISE',
  REJEITADO: 'REPROVADO',
  REPROVADO: 'REPROVADO'
};
const MP_STATUS_CRUS = [['AGUARDANDO_ASSINATURA', 'Aguardando Assinatura'], ['REASSINATURA_NECESSARIA', 'Reassinatura Necessária'], ['PROCESSANDO', 'Processando'], ['APROVADO', 'Aprovado'], ['ERRO', 'Erro'], ['AVERBADO', 'Averbado'], ['AGUARDA_AVERBACAO', 'Aguarda Averbação'], ['EM_ANALISE', 'Em Análise'], ['ANALISE_PROMOTORA', 'Análise Promotora'], ['REENVIO_DOCUMENTO_APRESENTADO', 'Reenvio Doc. Apresentado'], ['REAPRESENTACAO', 'Reapresentação'], ['CORRIGIR_DADOS_BANCARIOS', 'Corrigir Dados Bancários'], ['REENVIAR_DOCUMENTO', 'Reenviar Documento'], ['PENDENCIA', 'Pendência'], ['AGUARDANDO_PAGAMENTO', 'Aguardando Pagamento'], ['PAGO', 'Pago'], ['CANCELAMENTO_SOLICITADO', 'Cancelamento Solicitado'], ['CANCELADO', 'Cancelado'], ['DESAVERBADO', 'Desaverbado'], ['REJEITADO', 'Rejeitado'], ['REPROVADO', 'Reprovado']];
function mpDisplayStatus(p) {
  if (p.statusCru) return MP_STATUS_MAP[p.statusCru] ?? p.statusCru;
  return MP_STATUS_MAP[p.status] ?? p.status;
}
const MP_AWAITING_LINK_STATUSES = new Set(['AGUARDANDO_ASSINATURA', 'REASSINATURA_NECESSARIA', 'PROCESSANDO', 'APROVADO', 'ERRO']);
function mpResolveCta(p, meta) {
  const statusCru = p.statusCru ?? p.status;
  if (!MP_AWAITING_LINK_STATUSES.has(statusCru)) {
    return meta.cardCta ? {
      label: meta.cardCta,
      primary: meta.primary,
      icon: meta.ctaIcon
    } : null;
  }
  if (p.formalizacaoLink) {
    return {
      label: 'Assinar Proposta',
      primary: true,
      icon: 'external'
    };
  }
  return {
    label: 'Aguardando link...',
    primary: true,
    loading: true,
    disabled: true
  };
}
const mpEstiloCta = cta => ({
  width: '100%',
  boxSizing: 'border-box',
  height: 46,
  borderRadius: 999,
  background: 'var(--tenant-button)',
  color: 'var(--tenant-button-foreground)',
  fontFamily: 'inherit',
  fontWeight: 700,
  fontSize: 16,
  letterSpacing: '-0.01em',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  boxShadow: 'var(--shadow-sm)',
  opacity: cta.disabled ? 0.5 : 1
});
function MPCtaConteudo({
  cta
}) {
  return <>
      {cta.loading && <svg width="17" height="17" viewBox="0 0 24 24" fill="none" style={{
      animation: 'mp-spin 0.9s linear infinite'
    }}>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2.6" />
          <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        </svg>}
      {cta.icon === 'external' && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>}
      {cta.label}
    </>;
}
const MP_COMUNICADOS = {
  whatsapp: {
    tipo: 'whatsapp',
    titulo: 'Precisa de ajuda?',
    texto: 'Caso precise de ajuda com sua proposta, o atendimento está disponível no botão abaixo.',
    cta: 'Falar no WhatsApp'
  },
  'prazo-pagamento': {
    tipo: 'informativo',
    titulo: 'Prazo para pagamento',
    texto: 'Após a assinatura e aprovação de crédito o valor pode levar até 6 horas úteis para cair na conta. Finais de semana e feriados não são considerados nesse prazo.'
  }
};
const mpRate = tax => tax ? String(tax).split(' ')[0] : '—';
const mpBrl = n => 'R$ ' + n.toLocaleString('pt-BR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});
const mpBrlInt = n => 'R$ ' + Math.round(n).toLocaleString('pt-BR');
function MinhasPropostasScreen({
  onBack,
  onNew,
  onFgts,
  onRefiClick,
  onAssinar,
  onDocsContinue = null,
  bannerVariant = 'none',
  showSignLinkModal = true,
  signLinkDurationMs = 5000,
  propostas,
  topBanner = null,
  pesquisaBalao = null,
  ctaFlutuante = null,
  emptyState = null,
  destaque = null,
  semNovaSimulacao = false
}) {
  const [list, setList] = useStateMP(propostas || MP_PROPOSTAS);
  useEffectMP(() => {
    if (propostas) setList(propostas);
  }, [propostas]);
  const removeProposta = id => setList(l => l.filter(p => p.id !== id));
  const pendingCount = list.filter(p => mpDisplayStatus(p) === 'AGUARDANDO_ASSINATURA').length;
  const [active, setActive] = useStateMP(null);
  const [signLinkOpen, setSignLinkOpen] = useStateMP(showSignLinkModal);
  const [docsGuideOpen, setDocsGuideOpen] = useStateMP(false);
  useEffectMP(() => {
    setSignLinkOpen(showSignLinkModal);
  }, [showSignLinkModal]);
  const pendingProp = list.find(p => mpDisplayStatus(p) === 'AGUARDANDO_ASSINATURA');
  const pendingBank = pendingProp ? pendingProp.bank : 'Banco C6';
  const pendingBankLogo = pendingProp ? pendingProp.logo : null;
  const pendingValor = pendingProp ? pendingProp.valor : 2000;
  return <div data-screen-label="10 Minhas propostas" style={{
    height: '100%',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--background)'
  }}>
      <div style={{
      flex: 1,
      overflowY: 'auto',
      overflowX: 'hidden',
      minHeight: 0
    }}>
        {}
        <header style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '8px 20px 8px',
        position: 'relative'
      }}>
          <button aria-label="Voltar" onClick={onBack} style={{
          position: 'absolute',
          left: 12,
          top: '50%',
          transform: 'translateY(-50%)',
          width: 36,
          height: 36,
          borderRadius: 999,
          border: 0,
          background: 'transparent',
          display: 'grid',
          placeItems: 'center',
          cursor: 'pointer',
          color: 'var(--foreground)',
          padding: 0
        }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <MarcaLogo height={28} />
          <button aria-label="Ajuda" onClick={(window.useFAQ ? window.useFAQ() : {
          openFaq: () => {}
        }).openFaq} style={{
          position: 'absolute',
          right: 16,
          top: '50%',
          transform: 'translateY(-50%)',
          width: 36,
          height: 36,
          borderRadius: 999,
          border: 0,
          background: 'transparent',
          display: 'grid',
          placeItems: 'center',
          cursor: 'pointer',
          color: 'var(--muted-foreground)',
          padding: 0
        }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </button>
        </header>

        <div style={{
        padding: '4px 20px 28px',
        display: 'flex',
        flexDirection: 'column',
        gap: 18
      }}>
          {}
          {topBanner}
          {bannerVariant === 'fgts' && <MPFgtsBanner onClick={onFgts || onNew} />}
          {bannerVariant === 'refi' && <MPRefiBanner onClick={onRefiClick} />}

          {}
          <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
          padding: '4px 2px 0'
        }}>
            <h1 style={{
            margin: 0,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: 'var(--foreground)',
            lineHeight: 1.2,
            textWrap: 'pretty'
          }}>
              Minhas propostas
            </h1>
            {list.length === 0 && emptyState && !destaque ? null : <p style={{
            margin: 0,
            fontSize: 14,
            color: 'var(--muted-foreground)',
            lineHeight: 1.5
          }}>
              {list.length + (destaque ? 1 : 0)} {list.length + (destaque ? 1 : 0) === 1 ? 'proposta' : 'propostas'} no seu histórico.
            </p>}
          </div>

          {}
          {list.length === 0 ? <>
              {destaque ? destaque.node : null}
              {emptyState || <MPEmptyState onNew={onNew} />}
            </> : <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10
        }}>
              {destaque && destaque.topo ? destaque.node : null}
              {list.map(p => <MPMinimalCard key={p.id} p={p} onOpen={() => setActive(p)} onAssinar={onAssinar ? () => onAssinar(p) : null} onDelete={() => removeProposta(p.id)} />)}
              {destaque && !destaque.topo ? destaque.node : null}
            </div>}

          {}
          {list.length > 0 && !semNovaSimulacao && <button type="button" onClick={onNew} style={{
          marginTop: 4,
          height: 52,
          borderRadius: 16,
          border: '1.5px dashed var(--border)',
          background: 'transparent',
          color: 'var(--foreground)',
          fontFamily: 'inherit',
          fontSize: 14,
          fontWeight: 600,
          cursor: 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8
        }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Nova simulação
            </button>}

          {}
          {ctaFlutuante && <div aria-hidden="true" style={{
          flexShrink: 0,
          height: 96
        }} />}
        </div>
      </div>

      {ctaFlutuante}
      {pesquisaBalao}

      {}
      <MPDetailSheet proposta={active} onClose={() => setActive(null)} onAssinar={onAssinar ? () => {
      const alvo = active;
      setActive(null);
      onAssinar(alvo);
    } : null} onDelete={() => {
      if (active) {
        removeProposta(active.id);
        setActive(null);
      }
    }} />

      {}
      {window.GeracaoLinkAssinaturaModal && <GeracaoLinkAssinaturaModal open={signLinkOpen} bank={pendingBank} bankLogo={pendingBankLogo} valor={pendingValor} durationMs={signLinkDurationMs} onClose={() => setSignLinkOpen(false)} onComplete={() => {
      setSignLinkOpen(false);
      setDocsGuideOpen(true);
    }} />}

      {}
      {window.DocsGuidelinesModal && <DocsGuidelinesModal open={docsGuideOpen} onClose={() => setDocsGuideOpen(false)} onContinue={() => {
      setDocsGuideOpen(false);
      if (onDocsContinue) onDocsContinue();
    }} />}
    </div>;
}
function MPMinimalCard({
  p,
  onOpen,
  onAssinar,
  onDelete
}) {
  const meta = MP_STATUS[mpDisplayStatus(p)];
  const cta = meta ? mpResolveCta(p, meta) : null;
  const assinavel = !!(onAssinar && cta && cta.icon === 'external' && !cta.disabled);
  const valorLabel = meta && meta.valorLabel || 'Você recebe';
  const isFaded = !!(meta && meta.esmaecido);
  const [menuOpen, setMenuOpen] = useStateMP(false);
  return <div role="button" tabIndex={0} onClick={onOpen} onKeyDown={e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen();
    }
  }} style={{
    cursor: 'pointer',
    position: 'relative',
    boxSizing: 'border-box',
    background: 'var(--card)',
    borderRadius: 20,
    border: '1px solid var(--border)',
    boxShadow: '0 1px 2px rgba(10,19,32,0.03)',
    padding: 14,
    opacity: isFaded ? 0.62 : 1,
    transition: 'transform .15s ease, box-shadow .15s ease, opacity .2s ease'
  }} onMouseDown={e => {
    e.currentTarget.style.transform = 'scale(0.997)';
  }} onMouseUp={e => {
    e.currentTarget.style.transform = 'scale(1)';
  }} onMouseLeave={e => {
    e.currentTarget.style.transform = 'scale(1)';
  }}>
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }}>
        {}
        <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 10
      }}>
          <div style={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          background: '#fff',
          border: '1px solid var(--border)',
          display: 'grid',
          placeItems: 'center',
          overflow: 'hidden',
          flexShrink: 0
        }}>
            <img src={window.resolveAsset ? window.resolveAsset(p.logo) : p.logo} alt="" style={{
            width: '76%',
            height: '76%',
            objectFit: 'contain'
          }} />
          </div>
          <div style={{
          minWidth: 0,
          flex: 1,
          paddingTop: 2
        }}>
            <div style={{
            fontSize: 16,
            fontWeight: 700,
            color: 'var(--foreground)',
            letterSpacing: '-0.01em',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            lineHeight: 1.2
          }}>{p.bank}</div>
            <div style={{
            fontSize: 12,
            color: 'var(--muted-foreground)',
            marginTop: 1,
            fontVariantNumeric: 'tabular-nums'
          }}>
              {p.createdAt}{p.createdTime ? ` · ${p.createdTime}` : ''}
            </div>
          </div>

          {}
          <div style={{
          position: 'relative',
          flexShrink: 0
        }}>
            <span role="button" aria-label="Mais opções" aria-haspopup="menu" aria-expanded={menuOpen} onClick={e => {
            e.stopPropagation();
            setMenuOpen(v => !v);
          }} style={{
            width: 40,
            height: 40,
            borderRadius: 999,
            background: menuOpen ? 'var(--muted)' : 'transparent',
            display: 'grid',
            placeItems: 'center',
            color: 'var(--foreground)',
            cursor: 'pointer',
            transition: 'background .12s ease'
          }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="5" r="1.8" />
                <circle cx="12" cy="12" r="1.8" />
                <circle cx="12" cy="19" r="1.8" />
              </svg>
            </span>

            {menuOpen && <>
                {}
                <div onClick={e => {
              e.stopPropagation();
              setMenuOpen(false);
            }} style={{
              position: 'fixed',
              inset: 0,
              zIndex: 40
            }} />
                <div role="menu" onClick={e => e.stopPropagation()} style={{
              position: 'absolute',
              top: 'calc(100% + 4px)',
              right: 0,
              zIndex: 41,
              minWidth: 180,
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: 14,
              boxShadow: '0 12px 28px -8px rgb(10 19 32 / 0.24)',
              padding: 6,
              animation: 'mp-menu-in .14s ease-out'
            }}>
                  <button type="button" role="menuitem" onClick={e => {
                e.stopPropagation();
                setMenuOpen(false);
                onDelete && onDelete();
              }} style={{
                all: 'unset',
                boxSizing: 'border-box',
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 9,
                cursor: 'pointer',
                color: 'var(--destructive-fg)',
                fontSize: 14,
                fontWeight: 600
              }} onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--destructive-bg)';
              }} onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
              }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      <line x1="10" y1="11" x2="10" y2="17" />
                      <line x1="14" y1="11" x2="14" y2="17" />
                    </svg>
                    Excluir oferta
                  </button>
                </div>
              </>}
          </div>
        </div>

        {}
        <div>
          <span style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          height: 28,
          padding: '0 12px',
          borderRadius: 999,
          background: meta.bg,
          border: `1px solid ${meta.border}`,
          color: meta.fg,
          fontSize: 12.5,
          fontWeight: 600,
          letterSpacing: '.01em'
        }}>
            {meta.label}
          </span>
        </div>

        {}
        <div style={{
        background: 'var(--muted)',
        borderRadius: 14,
        padding: '13px 14px',
        display: 'flex',
        flexDirection: 'column',
        gap: 11
      }}>
          <div style={{
          textAlign: 'center'
        }}>
            <div style={{
            fontSize: 13,
            color: 'var(--muted-foreground)',
            fontWeight: 500
          }}>
              {valorLabel}
            </div>
            <div style={{
            fontSize: 25,
            fontWeight: 700,
            color: 'var(--foreground)',
            letterSpacing: '-0.02em',
            fontVariantNumeric: 'tabular-nums',
            lineHeight: 1.1,
            marginTop: 1
          }}>{mpBrl(p.valor)}</div>
          </div>
          <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          textAlign: 'center'
        }}>
            <MPMetric label="Prazo" value={`${p.prazo}x`} />
            <MPMetric label="Parcela" value={mpBrlInt(p.parcela)} />
            <MPMetric label="Juros (a.m)" value={mpRate(p.tax)} />
          </div>
          {}
          <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 5,
          paddingTop: 10,
          borderTop: '1px solid var(--border)',
          color: 'var(--muted-foreground)',
          fontSize: 12.5,
          fontWeight: 500
        }}>
            Ver detalhes da proposta
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </div>
        </div>

        {}
        {meta.alerta && <div style={{
        display: 'flex',
        gap: 9,
        padding: '10px 12px',
        borderRadius: 12,
        border: '1px solid var(--warning-border)',
        background: 'var(--warning-bg)'
      }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--warning-fg)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{
          flexShrink: 0,
          marginTop: 1
        }}>
              <circle cx="12" cy="12" r="10" /><path d="M12 8v5" /><path d="M12 16h.01" />
            </svg>
            <div style={{
          minWidth: 0
        }}>
              <div style={{
            fontSize: 13.5,
            fontWeight: 700,
            color: 'var(--warning-fg)',
            lineHeight: 1.3
          }}>
                {meta.alerta.titulo}
              </div>
              <div style={{
            fontSize: 12.5,
            color: 'var(--warning-fg)',
            lineHeight: 1.4,
            marginTop: 2
          }}>
                {meta.alerta.texto}
              </div>
            </div>
          </div>}

        {}
        {cta && cta.primary && <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 12
      }}>
          {assinavel ? <button type="button" onClick={e => {
          e.stopPropagation();
          onAssinar();
        }} style={{
          ...mpEstiloCta(cta),
          border: 0,
          cursor: 'pointer'
        }}>
              <MPCtaConteudo cta={cta} />
            </button> : <span role="button" aria-disabled={cta.disabled ? 'true' : undefined} style={mpEstiloCta(cta)}>
              <MPCtaConteudo cta={cta} />
            </span>}
        </div>}

        {}
        {meta.comunicado && MP_COMUNICADOS[meta.comunicado] && <MPComunicado c={MP_COMUNICADOS[meta.comunicado]} />}
      </div>
      <style>{`@keyframes mp-menu-in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } } @keyframes mp-spin { to { transform: rotate(360deg); } }`}</style>
    </div>;
}
function MPComunicado({
  c
}) {
  const isWpp = c.tipo === 'whatsapp';
  const bg = isWpp ? 'var(--success-bg)' : 'var(--info-bg)';
  const border = isWpp ? 'var(--success-border)' : 'var(--info-border)';
  const fg = isWpp ? 'var(--success-fg)' : 'var(--info-fg)';
  return <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    padding: 12,
    borderRadius: 14,
    border: `1px solid ${border}`,
    background: bg
  }}>
      <div style={{
      display: 'flex',
      gap: 9
    }}>
        <span style={{
        flexShrink: 0,
        marginTop: 1,
        color: fg
      }}>
          {isWpp ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg> : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />
            </svg>}
        </span>
        <div style={{
        minWidth: 0
      }}>
          <div style={{
          fontSize: 13.5,
          fontWeight: 700,
          color: fg,
          lineHeight: 1.3
        }}>
            {c.titulo}
          </div>
          {}
          {c.texto ? <div style={{
          fontSize: 12.5,
          color: fg,
          lineHeight: 1.4,
          marginTop: 2
        }}>
              {c.texto}
            </div> : null}
        </div>
      </div>
      {c.cta && React.createElement(c.href ? 'a' : 'span', {
      ...(c.href ? {
        href: c.href,
        target: '_blank',
        rel: 'noopener noreferrer',
        className: 'bnm-foco'
      } : {
        role: 'button',
        'aria-label': c.cta
      }),
      onClick: e => {
        e.stopPropagation();
      },
      style: {
        width: '100%',
        boxSizing: 'border-box',
        height: 46,
        borderRadius: 999,
        background: '#25D366',
        color: '#fff',
        fontFamily: 'inherit',
        fontWeight: 700,
        fontSize: 15,
        letterSpacing: '-0.01em',
        textDecoration: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        cursor: 'pointer'
      }
    }, <MPWhatsAppIcon size={20} />, c.cta)}
    </div>;
}
const mpBannerShell = {
  position: 'relative',
  overflow: 'hidden',
  borderRadius: 18,
  padding: '18px 18px 18px',
  background: 'linear-gradient(135deg, var(--tenant-primary) 0%, color-mix(in oklab, var(--tenant-primary), #2f5d86 55%) 100%)',
  color: '#fff',
  cursor: 'pointer',
  boxShadow: '0 8px 22px -12px color-mix(in oklab, var(--tenant-primary), transparent 25%)',
  display: 'flex',
  flexDirection: 'column',
  gap: 12
};
const mpBannerPill = {
  position: 'relative',
  alignSelf: 'flex-start',
  display: 'inline-flex',
  alignItems: 'center',
  height: 36,
  padding: '0 16px',
  borderRadius: 999,
  background: 'rgba(255,255,255,0.14)',
  border: '1px solid rgba(255,255,255,0.22)',
  color: '#fff',
  fontSize: 13.5,
  fontWeight: 600,
  letterSpacing: '-0.01em'
};
function MPFgtsBanner({
  onClick
}) {
  return <div role="button" tabIndex={0} onClick={onClick} onKeyDown={e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick && onClick();
    }
  }} style={mpBannerShell}>
      <div aria-hidden="true" style={{
      position: 'absolute',
      top: -60,
      right: -40,
      width: 200,
      height: 200,
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 70%)',
      pointerEvents: 'none'
    }} />
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      position: 'relative'
    }}>
        <MPCakeIcon size={26} />
        <div style={{
        fontSize: 17,
        fontWeight: 700,
        letterSpacing: '-0.01em',
        lineHeight: 1.25,
        marginTop: 4
      }}>
          Antecipe seu Saque-Aniversário
        </div>
        <div style={{
        fontSize: 13.5,
        color: 'rgba(255,255,255,0.78)',
        lineHeight: 1.45
      }}>
          Antecipe seu FGTS, 100% digital, PIX na conta.
        </div>
      </div>
      <span style={mpBannerPill}>Quero antecipar</span>
    </div>;
}
function MPRefiBanner({
  onClick
}) {
  return <div role="button" tabIndex={0} onClick={onClick} onKeyDown={e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick && onClick();
    }
  }} style={mpBannerShell}>
      <div aria-hidden="true" style={{
      position: 'absolute',
      top: -60,
      right: -40,
      width: 200,
      height: 200,
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 70%)',
      pointerEvents: 'none'
    }} />
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      position: 'relative'
    }}>
        <MPCarIcon size={26} />
        <div style={{
        fontSize: 17,
        fontWeight: 700,
        letterSpacing: '-0.01em',
        lineHeight: 1.25,
        marginTop: 4
      }}>
          Empréstimo com garantia de veículo
        </div>
        <div style={{
        fontSize: 13.5,
        color: 'rgba(255,255,255,0.78)',
        lineHeight: 1.45
      }}>
          Juros menores, mais crédito e você continua usando o carro.
        </div>
      </div>
      <span style={mpBannerPill}>Entender mais</span>
    </div>;
}
function MPCarIcon({
  size = 24
}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 16.5H9" />
      <path d="M2.5 16.5v-3.1c0-.4.13-.79.37-1.1L4.6 9.9" />
      <path d="M4.6 9.9l1.5-3.3A2.5 2.5 0 0 1 8.38 5.1h5.9c.86 0 1.66.44 2.12 1.17l1.9 3.02" />
      <path d="M4.6 9.9h12.2l3.06.76c.68.17 1.14.79 1.14 1.49v1.85a2.5 2.5 0 0 1-2.5 2.5" />
      <circle cx="6.5" cy="16.5" r="2" />
      <circle cx="16.5" cy="16.5" r="2" />
    </svg>;
}
function MPCakeIcon({
  size = 24
}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 21h16" />
      <path d="M4 21v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7" />
      <path d="M4 16c1.2 0 1.2 1 2.4 1s1.2-1 2.4-1 1.2 1 2.4 1 1.2-1 2.4-1 1.2 1 2.4 1 1.2-1 2.4-1" />
      <path d="M8 12V9" />
      <path d="M12 12V9" />
      <path d="M16 12V9" />
      <path d="M8 9a1 1 0 0 1-1-1c0-.6 1-1.8 1-1.8S9 7.4 9 8a1 1 0 0 1-1 1Z" fill="currentColor" stroke="none" />
      <path d="M12 9a1 1 0 0 1-1-1c0-.6 1-1.8 1-1.8S13 7.4 13 8a1 1 0 0 1-1 1Z" fill="currentColor" stroke="none" />
      <path d="M16 9a1 1 0 0 1-1-1c0-.6 1-1.8 1-1.8S17 7.4 17 8a1 1 0 0 1-1 1Z" fill="currentColor" stroke="none" />
    </svg>;
}
function MPMetric({
  label,
  value
}) {
  return <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 4
  }}>
      <span style={{
      fontSize: 12.5,
      color: 'var(--muted-foreground)',
      fontWeight: 500
    }}>{label}</span>
      <span style={{
      fontSize: 15,
      fontWeight: 700,
      color: 'var(--foreground)',
      letterSpacing: '-0.01em',
      fontVariantNumeric: 'tabular-nums'
    }}>{value}</span>
    </div>;
}
function MPWhatsAppIcon({
  size = 20
}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.359.101 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.304-1.654a11.881 11.881 0 0 0 5.683 1.448h.005c6.582 0 11.94-5.358 11.944-11.892a11.821 11.821 0 0 0-3.416-8.453" />
    </svg>;
}
function MPChatIcon({
  size = 18
}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>;
}
function MPWhatsAppHelp({
  onClick
}) {
  return <div style={{
    background: '#EAF7EF',
    border: '1px solid #1FA64D',
    borderRadius: 16,
    padding: 16,
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
    textAlign: 'left'
  }}>
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }}>
        <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        color: '#15803D',
        fontWeight: 700,
        fontSize: 15,
        letterSpacing: '-0.01em'
      }}>
          <MPChatIcon size={17} />
          Precisa de ajuda?
        </div>
        <p style={{
        margin: 0,
        fontSize: 13.5,
        color: '#2F6B47',
        lineHeight: 1.5
      }}>
          Caso precise de ajuda com sua proposta, o atendimento está disponível no botão abaixo.
        </p>
      </div>
      <button type="button" onClick={e => {
      e.stopPropagation();
      onClick && onClick(e);
    }} style={{
      width: '100%',
      boxSizing: 'border-box',
      height: 52,
      borderRadius: 999,
      border: 0,
      background: '#25D366',
      color: '#fff',
      fontFamily: 'inherit',
      fontWeight: 700,
      fontSize: 16,
      letterSpacing: '-0.01em',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10
    }}>
        <MPWhatsAppIcon size={20} />
        Falar com especialista
      </button>
    </div>;
}
function MPDetailSheet({
  proposta,
  onClose,
  onAssinar,
  onDelete
}) {
  const [menuOpen, setMenuOpen] = useStateMP(false);
  const open = !!proposta;
  if (!open) return null;
  const p = proposta;
  const meta = MP_STATUS[mpDisplayStatus(p)];
  const cta = meta ? mpResolveCta(p, meta) : null;
  const assinavel = !!(onAssinar && cta && cta.icon === 'external' && !cta.disabled);
  const seguro = p.seguro != null ? p.seguro : 500;
  const valorFinanciado = p.valorFinanciado != null ? p.valorFinanciado : p.valor + seguro;
  const conta = p.conta || 'Ag. 0001 · CC 12.345-6';
  const bancoDeposito = p.bancoDeposito || 'Nubank SA';
  return <div role="dialog" aria-modal="true" aria-label={`Proposta ${p.bank}`} onClick={onClose} style={{
    position: 'absolute',
    inset: 0,
    zIndex: 30,
    background: 'rgba(10, 19, 32, 0.42)',
    animation: 'mp-overlay-in .18s ease-out',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end'
  }}>
      <div onClick={e => e.stopPropagation()} style={{
      background: 'var(--background)',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      display: 'flex',
      flexDirection: 'column',
      maxHeight: '92%',
      boxShadow: '0 -8px 24px -8px rgb(10 19 32 / 0.18)',
      animation: 'mp-sheet-in .26s cubic-bezier(.32,.72,0,1)',
      overflow: 'hidden'
    }}>
        {}
        <div style={{
        padding: '10px 0 4px',
        display: 'flex',
        justifyContent: 'center',
        flexShrink: 0
      }}>
          <div style={{
          width: 36,
          height: 4,
          borderRadius: 999,
          background: 'var(--border)'
        }} />
        </div>

        {}
        <div style={{
        padding: '8px 20px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        flexShrink: 0
      }}>
          <div style={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          background: '#fff',
          border: '1px solid var(--border)',
          display: 'grid',
          placeItems: 'center',
          overflow: 'hidden',
          flexShrink: 0
        }}>
            <img src={window.resolveAsset ? window.resolveAsset(p.logo) : p.logo} alt="" style={{
            width: '78%',
            height: '78%',
            objectFit: 'contain'
          }} />
          </div>
          <div style={{
          flex: 1,
          minWidth: 0
        }}>
            <div style={{
            fontSize: 18,
            fontWeight: 700,
            color: 'var(--foreground)',
            letterSpacing: '-0.01em',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}>
              {p.bank}
            </div>
            <div style={{
            fontSize: 13,
            color: 'var(--muted-foreground)',
            marginTop: 2,
            fontVariantNumeric: 'tabular-nums'
          }}>
              nº proposta {p.id.replace(/\D/g, '') || p.id.toUpperCase()}
            </div>
          </div>

          {}
          <div style={{
          position: 'relative',
          flexShrink: 0
        }}>
            <button type="button" aria-label="Mais opções" aria-haspopup="menu" aria-expanded={menuOpen} onClick={e => {
            e.stopPropagation();
            setMenuOpen(v => !v);
          }} style={{
            width: 36,
            height: 36,
            borderRadius: 999,
            border: 0,
            background: menuOpen ? 'var(--muted)' : 'transparent',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
            color: 'var(--foreground)',
            padding: 0,
            transition: 'background .12s ease'
          }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="5" r="1.8" />
                <circle cx="12" cy="12" r="1.8" />
                <circle cx="12" cy="19" r="1.8" />
              </svg>
            </button>
            {menuOpen && <>
                <div onClick={e => {
              e.stopPropagation();
              setMenuOpen(false);
            }} style={{
              position: 'fixed',
              inset: 0,
              zIndex: 40
            }} />
                <div role="menu" onClick={e => e.stopPropagation()} style={{
              position: 'absolute',
              top: 'calc(100% + 4px)',
              right: 0,
              zIndex: 41,
              minWidth: 180,
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: 14,
              boxShadow: '0 12px 28px -8px rgb(10 19 32 / 0.24)',
              padding: 6,
              animation: 'mp-menu-in .14s ease-out'
            }}>
                  <button type="button" role="menuitem" onClick={e => {
                e.stopPropagation();
                setMenuOpen(false);
                onDelete && onDelete();
              }} style={{
                all: 'unset',
                boxSizing: 'border-box',
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 9,
                cursor: 'pointer',
                color: 'var(--destructive-fg)',
                fontSize: 14,
                fontWeight: 600
              }} onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--destructive-bg)';
              }} onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
              }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      <line x1="10" y1="11" x2="10" y2="17" />
                      <line x1="14" y1="11" x2="14" y2="17" />
                    </svg>
                    Excluir oferta
                  </button>
                </div>
              </>}
          </div>
          <button onClick={onClose} aria-label="Fechar" style={{
          width: 36,
          height: 36,
          borderRadius: 999,
          border: 0,
          background: 'var(--muted)',
          display: 'grid',
          placeItems: 'center',
          cursor: 'pointer',
          color: 'var(--foreground)',
          flexShrink: 0
        }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {}
        <div style={{
        flex: 1,
        minHeight: 0,
        overflowY: 'auto',
        overflowX: 'hidden',
        padding: '4px 20px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: 16
      }}>
          {}
          <div>
            <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            height: 28,
            padding: '0 12px',
            borderRadius: 999,
            background: meta.bg,
            border: `1px solid ${meta.border}`,
            color: meta.fg,
            fontSize: 12,
            fontWeight: 600
          }}>
              <span style={{
              width: 6,
              height: 6,
              borderRadius: 999,
              background: 'currentColor'
            }} />
              {meta.label}
            </span>
          </div>

          {}
          <div style={{
          background: 'var(--muted)',
          borderRadius: 16,
          padding: '18px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: 16
        }}>
            <div style={{
            textAlign: 'center'
          }}>
              <div style={{
              fontSize: 13,
              fontWeight: 500,
              color: 'var(--muted-foreground)',
              marginBottom: 2
            }}>
                {MP_STATUS[mpDisplayStatus(p)] && MP_STATUS[mpDisplayStatus(p)].valorLabel || 'Você recebe'}
              </div>
              <div style={{
              fontSize: 32,
              fontWeight: 700,
              color: 'var(--foreground)',
              letterSpacing: '-0.025em',
              fontVariantNumeric: 'tabular-nums',
              lineHeight: 1.05
            }}>
                {mpBrl(p.valor)}
              </div>
            </div>
            <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            textAlign: 'center'
          }}>
              <MPMetric label="Prazo" value={`${p.prazo}x`} />
              <MPMetric label="Parcela" value={mpBrlInt(p.parcela)} />
              <MPMetric label="Juros (a.m)" value={mpRate(p.tax)} />
            </div>
          </div>

          {}
          <div style={{
          background: 'var(--muted)',
          borderRadius: 16,
          padding: '16px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12
        }}>
            <div style={{
            fontSize: 15,
            fontWeight: 700,
            color: 'var(--foreground)',
            letterSpacing: '-0.01em'
          }}>
              Contrato
            </div>
            <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8
          }}>
              <MPKV label="Valor financiado" value={mpBrl(valorFinanciado)} />
              <MPKV label="Seguro" value={mpBrl(seguro)} />
            </div>
          </div>

          {}
          <div style={{
          background: 'var(--muted)',
          borderRadius: 16,
          padding: '16px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12
        }}>
            <div>
              <div style={{
              fontSize: 15,
              fontWeight: 700,
              color: 'var(--foreground)',
              letterSpacing: '-0.01em'
            }}>
                Dados bancários
              </div>
              <div style={{
              fontSize: 13,
              color: 'var(--muted-foreground)',
              marginTop: 2,
              lineHeight: 1.4
            }}>
                O valor será depositado na conta abaixo
              </div>
            </div>
            <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8
          }}>
              <MPKV label="Conta" value={conta} />
              <MPKV label="Banco" value={bancoDeposito} />
            </div>
          </div>

          {}
          <button type="button" onClick={e => {
          e.stopPropagation();
        }} style={{
          all: 'unset',
          cursor: 'pointer',
          boxSizing: 'border-box',
          width: '100%',
          background: 'var(--info-bg)',
          border: '1px solid var(--info-border)',
          borderRadius: 16,
          padding: '14px 16px',
          display: 'flex',
          gap: 10,
          alignItems: 'flex-start'
        }}>
            <span style={{
            flexShrink: 0,
            color: 'var(--info-fg)',
            marginTop: 1
          }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
            </span>
            <span style={{
            fontSize: 13.5,
            color: 'var(--info-fg)',
            lineHeight: 1.5,
            fontWeight: 500
          }}>
              Nem todos os dados estão aqui.{' '}
              <span style={{
              textDecoration: 'underline',
              fontWeight: 700
            }}>Clique aqui</span>{' '}
              para mais informações.
            </span>
          </button>

          {}
          <MPWhatsAppHelp />
        </div>

        {}
        <div style={{
        flexShrink: 0,
        padding: '12px 20px 20px',
        background: 'var(--background)',
        borderTop: '1px solid var(--border)'
      }}>
          {}
          <button type="button" disabled={!!(cta && cta.disabled)} onClick={assinavel ? onAssinar : onClose} style={{
          width: '100%',
          height: 52,
          borderRadius: 999,
          border: 0,
          background: cta && cta.primary ? 'var(--tenant-button)' : 'var(--muted)',
          color: cta && cta.primary ? 'var(--tenant-button-foreground)' : 'var(--foreground)',
          fontFamily: 'inherit',
          fontWeight: 700,
          fontSize: 16,
          cursor: cta && cta.disabled ? 'default' : 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          boxShadow: cta && cta.primary ? 'var(--shadow-sm)' : 'none',
          opacity: cta && cta.disabled ? 0.5 : 1
        }}>
            {cta && cta.loading && <svg width="17" height="17" viewBox="0 0 24 24" fill="none" style={{
            animation: 'mp-spin 0.9s linear infinite'
          }}>
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2.6" />
                <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
              </svg>}
            {cta && cta.icon === 'external' && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>}
            {cta ? cta.label : 'Fechar'}
          </button>
        </div>
      </div>
      <style>{`
        @keyframes mp-overlay-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes mp-sheet-in { from { transform: translateY(100%); } to { transform: translateY(0); } }
      `}</style>
    </div>;
}
function MPKV({
  label,
  value
}) {
  return <div style={{
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 12
  }}>
      <span style={{
      fontSize: 14,
      color: 'var(--muted-foreground)'
    }}>{label}</span>
      <span style={{
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--foreground)',
      fontVariantNumeric: 'tabular-nums',
      textAlign: 'right'
    }}>{value}</span>
    </div>;
}
function MPDetailRow({
  label,
  value,
  last
}) {
  return <div style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 14px',
    borderBottom: last ? 'none' : '1px solid var(--border)'
  }}>
      <span style={{
      fontSize: 13,
      color: 'var(--muted-foreground)'
    }}>{label}</span>
      <span style={{
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--foreground)',
      fontVariantNumeric: 'tabular-nums'
    }}>{value}</span>
    </div>;
}
function mpLinkBtnStyle() {
  return {
    all: 'unset',
    cursor: 'pointer',
    height: 40,
    padding: '0 12px',
    borderRadius: 10,
    color: 'var(--foreground)',
    fontSize: 13,
    fontWeight: 500,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8
  };
}
function MPEmptyState({
  onNew
}) {
  return <div style={{
    background: 'var(--card)',
    border: '1px solid var(--border)',
    borderRadius: 22,
    padding: '32px 22px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 12,
    textAlign: 'center'
  }}>
      <div style={{
      width: 56,
      height: 56,
      borderRadius: '50%',
      background: 'var(--muted)',
      display: 'grid',
      placeItems: 'center',
      color: 'var(--muted-foreground)'
    }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
          <path d="M8 8h8" />
          <path d="M8 12h6" />
        </svg>
      </div>
      <h3 style={{
      margin: 0,
      fontSize: 16,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      color: 'var(--foreground)'
    }}>
        Nenhuma proposta ainda
      </h3>
      <p style={{
      margin: 0,
      fontSize: 13,
      color: 'var(--muted-foreground)',
      lineHeight: 1.5,
      maxWidth: 260
    }}>
        Faça sua primeira simulação para ver as ofertas dos bancos parceiros.
      </p>
      <button onClick={onNew} style={{
      marginTop: 6,
      height: 44,
      padding: '0 24px',
      borderRadius: 999,
      border: 0,
      background: 'var(--tenant-button)',
      color: 'var(--tenant-button-foreground)',
      fontFamily: 'inherit',
      fontSize: 14,
      fontWeight: 600,
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6
    }}>
          Simular agora
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
    </div>;
}
Object.assign(window, {
  MinhasPropostasScreen,
  MP_PROPOSTAS,
  MP_STATUS_MAP,
  MP_STATUS_CRUS,
  MP_AWAITING_LINK_STATUSES,
  mpDisplayStatus
});