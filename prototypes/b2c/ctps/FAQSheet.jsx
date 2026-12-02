const {
  useState: useStateFAQ,
  useRef: useRefFAQ,
  useEffect: useEffectFAQ
} = React;
const appName = () => typeof window !== 'undefined' && window.__tenantName || 'BMG';
const FAQ_DATA = [{
  id: 'all',
  title: null,
  items: [{
    q: 'O que é o Consignado CLT?',
    a: 'É um empréstimo com desconto direto na folha de pagamento, disponível para trabalhadores com carteira assinada.'
  }, {
    q: 'Quem pode contratar?',
    a: 'Para contratar, é necessário ser CLT ativo, ter tempo mínimo de vínculo conforme a política da empresa ou do banco, margem consignável disponível, CPF regular e atender aos critérios de análise de crédito da instituição financeira.'
  }, {
    q: 'Como simular e contratar?',
    a: () => <>
            <p style={{
        margin: '0 0 12px'
      }}>
              Acesse o site da {appName()} e clique em <b>Solicitar Crédito</b>.
            </p>
            <p style={{
        margin: '0 0 12px'
      }}>
              No link para o qual você será direcionado, selecione <b>Simular agora</b>.
            </p>
            <p style={{
        margin: '0 0 12px'
      }}>
              Preencha os dados solicitados de forma rápida e segura.
            </p>
            <p style={{
        margin: '0 0 12px'
      }}>
              Visualize sua oferta disponível ou, se preferir, fale com um especialista clicando em <b>Falar com um vendedor</b>.
            </p>
            <p style={{
        margin: 0
      }}>
              Após a formalização e aprovação do contrato, o valor é creditado em sua conta em até 24 horas.
            </p>
          </>,
    searchText: () => `Acesse o site da ${appName()} e clique em Solicitar Crédito. No link para o qual você será direcionado, selecione Simular agora. Preencha os dados solicitados de forma rápida e segura. Visualize sua oferta disponível ou, se preferir, fale com um especialista clicando em Falar com um vendedor. Após a formalização e aprovação do contrato, o valor é creditado em sua conta em até 24 horas.`
  }, {
    q: 'O que é margem consignável?',
    a: 'É a porcentagem do seu salário disponível que pode ser comprometida com as parcelas do consignado. Por lei, o limite é de até 35% da sua remuneração disponível (salário líquido, após descontos obrigatórios como INSS e IRRF). Rendas extras como 13º salário e bonificações não entram nesse cálculo.'
  }, {
    q: 'Como as parcelas são pagas?',
    a: 'O desconto é feito diretamente na sua folha de pagamento pelo empregador. Se por algum motivo a parcela não for descontada (por exemplo, remuneração insuficiente no mês), o pagamento passa a ser sua responsabilidade.'
  }, {
    q: 'Posso ter mais de um empréstimo consignado?',
    a: 'É possível ter mais de um empréstimo consignado, desde que o valor total das parcelas não ultrapasse a sua margem consignável. A quantidade de contratos permitidos depende das regras de cada banco, podendo variar conforme a instituição.'
  }, {
    q: 'Minha parcela não foi descontada na folha. O que fazer?',
    a: <>
            <p style={{
        margin: '0 0 12px'
      }}>
              Isso pode acontecer quando sua remuneração disponível no mês não foi suficiente. Nesse caso:
            </p>
            <ul style={{
        margin: 0,
        paddingLeft: 20,
        display: 'flex',
        flexDirection: 'column',
        gap: 6
      }}>
              <li>Verifique com seu empregador o motivo.</li>
              <li>Pague a parcela para evitar encargos.</li>
            </ul>
          </>,
    searchText: 'Isso pode acontecer quando sua remuneração disponível no mês não foi suficiente. Verifique com seu empregador o motivo. Pague a parcela para evitar encargos.'
  }, {
    q: 'Quais dados são solicitados na contratação?',
    a: 'Para concluir a contratação, será necessário informar seus dados pessoais, endereço, dados bancários, além de enviar a foto de um documento de identidade válido e realizar a biometria por meio do link de contratação.'
  }, {
    q: 'A simulação garante a contratação?',
    a: 'Não. A oferta final depende de uma análise de crédito completa, que considera sua margem consignável, elegibilidade, dados atualizados do vínculo empregatício e outros critérios da nossa política de crédito. Se sua solicitação for recusada, as condições podem mudar no futuro, permitindo uma nova tentativa.'
  }]
}];
function faqAcharPorPergunta(pergunta) {
  for (const cat of FAQ_DATA) {
    const achado = (cat.items || []).find(it => it.q === pergunta);
    if (achado) return {
      ...achado,
      _catTitle: cat.title
    };
  }
  return null;
}
function FAQSheet({
  open,
  onClose,
  alvo = null
}) {
  const [query, setQuery] = useStateFAQ('');
  const [selected, setSelected] = useStateFAQ(null);
  const inputRef = useRefFAQ(null);
  const listScrollRef = useRefFAQ(null);
  useEffectFAQ(() => {
    if (open) {
      setQuery('');
      setSelected(alvo ? faqAcharPorPergunta(alvo) : null);
    }
  }, [open, alvo]);
  if (!open) return null;
  return <div role="dialog" aria-modal="true" aria-label="Central de ajuda" onClick={onClose} style={{
    position: 'absolute',
    inset: 0,
    zIndex: 30,
    background: 'rgba(10, 19, 32, 0.42)',
    animation: 'bk-overlay-in .18s ease-out'
  }}>
      <div onClick={e => e.stopPropagation()} style={{
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      top: 0,
      background: 'var(--background)',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 -8px 24px -8px rgb(10 19 32 / 0.15)',
      animation: 'bk-sheet-in .26s cubic-bezier(.32,.72,0,1)',
      overflow: 'hidden'
    }}>
        {selected ? <FAQAnswerPage item={selected} onBack={() => setSelected(null)} /> : <FAQListView query={query} setQuery={setQuery} onPickItem={setSelected} onClose={onClose} inputRef={inputRef} scrollRef={listScrollRef} />}
      </div>
    </div>;
}
function FAQListView({
  query,
  setQuery,
  onPickItem,
  onClose,
  inputRef,
  scrollRef
}) {
  const q = query.trim().toLowerCase();
  const matches = s => s.toLowerCase().includes(q);
  const sections = q ? FAQ_DATA.map(cat => {
    const titleHit = cat.title ? matches(cat.title) : false;
    const items = cat.items.filter(it => {
      if (matches(it.q)) return true;
      const raw = typeof it.a === 'string' ? it.a : it.searchText || '';
      const aText = typeof raw === 'function' ? raw() : raw;
      return matches(aText);
    });
    if (titleHit) return cat;
    if (items.length === 0) return null;
    return {
      ...cat,
      items
    };
  }).filter(Boolean) : FAQ_DATA;
  const totalItems = sections.reduce((n, s) => n + s.items.length, 0);
  return <>
        {}
        <div style={{
      padding: '10px 0 4px',
      display: 'grid',
      placeItems: 'center',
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
      padding: '4px 20px 12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexShrink: 0
    }}>
          <h2 style={{
        margin: 0,
        fontSize: 17,
        fontWeight: 700,
        letterSpacing: '-0.02em',
        color: 'var(--foreground)'
      }}>Como podemos ajudar?</h2>
          <button aria-label="Fechar" onClick={onClose} style={{
        width: 32,
        height: 32,
        borderRadius: 999,
        border: 0,
        background: 'var(--muted)',
        cursor: 'pointer',
        display: 'grid',
        placeItems: 'center',
        color: 'var(--foreground)',
        padding: 0,
        flexShrink: 0
      }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18" /><path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        {}
        <div ref={scrollRef} style={{
      flex: 1,
      overflowY: 'auto',
      padding: '0 20px 16px',
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }}>
          {}
          <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        height: 44,
        padding: '0 14px',
        background: 'var(--muted)',
        borderRadius: 12,
        flexShrink: 0
      }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{
          color: 'var(--muted-foreground)',
          flexShrink: 0
        }}>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar (ex: prazo, segurança, margem)" style={{
          flex: 1,
          minWidth: 0,
          height: '100%',
          border: 0,
          background: 'transparent',
          outline: 'none',
          fontFamily: 'inherit',
          fontSize: 15,
          color: 'var(--foreground)'
        }} />
            {query && <button aria-label="Limpar" onClick={() => setQuery('')} style={{
          width: 22,
          height: 22,
          borderRadius: 999,
          border: 0,
          background: 'var(--border)',
          cursor: 'pointer',
          display: 'grid',
          placeItems: 'center',
          color: 'var(--foreground)',
          padding: 0,
          flexShrink: 0
        }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18" /><path d="m6 6 12 12" />
                </svg>
              </button>}
          </div>

          {}
          <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 22
      }}>
            {totalItems === 0 && <div style={{
          padding: '40px 16px',
          textAlign: 'center',
          color: 'var(--muted-foreground)',
          fontSize: 14,
          lineHeight: 1.55
        }}>
                Nenhuma resposta encontrada para "<b style={{
            color: 'var(--foreground)'
          }}>{query}</b>".
                <br />
                Tente outra palavra ou navegue pelas categorias.
              </div>}

            {sections.map(cat => <FAQSection key={cat.id} title={cat.title} items={cat.items} query={q} catId={cat.id} onPickItem={onPickItem} />)}
          </div>
        </div>

        {}
        <div style={{
      flexShrink: 0,
      padding: '14px 20px 22px',
      borderTop: '1px solid var(--border)',
      display: 'flex',
      justifyContent: 'center',
      background: 'var(--background)'
    }}>
          <button type="button" onClick={() => {}} style={{
        border: 0,
        background: 'transparent',
        cursor: 'pointer',
        padding: '10px 16px',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        color: 'var(--tenant-primary)',
        fontFamily: 'inherit',
        fontSize: 17,
        fontWeight: 600,
        letterSpacing: '-0.01em'
      }}>
            <IcHeart size={20} strokeWidth={2} />
            <span>Deixe seu feedback</span>
          </button>
        </div>
      </>;
}
function FAQSection({
  title,
  items,
  query,
  catId,
  onPickItem
}) {
  return <section>
      {title && <div style={{
      fontSize: 11,
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      color: 'var(--muted-foreground)',
      margin: '0 0 10px 4px'
    }}>
          {title}
        </div>}
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }}>
        {items.map((it, idx) => {
        const id = `${catId}-${idx}`;
        return <FAQItem key={id} id={id} item={it} query={query} onPick={() => onPickItem({
          ...it,
          _catTitle: title
        })} />;
      })}
      </div>
    </section>;
}
function FAQItem({
  id,
  item,
  query,
  onPick
}) {
  return <button type="button" onClick={onPick} style={{
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '14px 16px',
    minHeight: 56,
    border: '1px solid var(--border)',
    borderRadius: 14,
    background: 'var(--background)',
    color: 'var(--foreground)',
    fontFamily: 'inherit',
    textAlign: 'left',
    cursor: 'pointer'
  }}>
      <span style={{
      flex: 1,
      minWidth: 0,
      fontSize: 14.5,
      lineHeight: 1.4,
      fontWeight: 500,
      letterSpacing: '-0.005em',
      color: 'var(--foreground)'
    }}>
        <Highlight text={item.q} query={query} />
      </span>
      <span style={{
      flexShrink: 0,
      width: 24,
      height: 24,
      display: 'grid',
      placeItems: 'center',
      color: 'var(--muted-foreground)'
    }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 6 6 6-6 6" />
        </svg>
      </span>
    </button>;
}
function FAQAnswerPage({
  item,
  onBack
}) {
  return <div style={{
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    background: 'var(--background)',
    animation: 'faq-page-in .24s cubic-bezier(.32,.72,0,1)'
  }}>
      {}
      <div style={{
      flexShrink: 0,
      padding: '14px 12px 10px',
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      borderBottom: '1px solid var(--border)'
    }}>
        <button type="button" aria-label="Voltar" onClick={onBack} style={{
        width: 36,
        height: 36,
        borderRadius: 999,
        border: 0,
        background: 'transparent',
        cursor: 'pointer',
        display: 'grid',
        placeItems: 'center',
        color: 'var(--foreground)',
        padding: 0,
        flexShrink: 0
      }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <div style={{
        fontSize: 11,
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.06em',
        color: 'var(--muted-foreground)',
        paddingLeft: 4
      }}>
          {item._catTitle || 'Central de ajuda'}
        </div>
      </div>

      {}
      <div style={{
      flex: 1,
      minHeight: 0,
      overflowY: 'auto',
      padding: '20px 24px 28px'
    }}>
        <h2 style={{
        margin: 0,
        fontSize: 22,
        lineHeight: 1.25,
        fontWeight: 700,
        letterSpacing: '-0.02em',
        color: 'var(--foreground)',
        textWrap: 'pretty'
      }}>{item.q}</h2>
        <div style={{
        marginTop: 16,
        fontSize: 15,
        lineHeight: 1.6,
        color: 'var(--foreground)',
        opacity: 0.85
      }}>
          {typeof item.a === 'function' ? item.a() : item.a}
        </div>
      </div>
    </div>;
}
function Highlight({
  text,
  query
}) {
  if (!query) return <>{text}</>;
  const idx = text.toLowerCase().indexOf(query);
  if (idx === -1) return <>{text}</>;
  const before = text.slice(0, idx);
  const hit = text.slice(idx, idx + query.length);
  const after = text.slice(idx + query.length);
  return <>
      {before}
      <mark style={{
      background: 'color-mix(in oklab, var(--tenant-primary), transparent 80%)',
      color: 'var(--foreground)',
      borderRadius: 3,
      padding: '0 2px'
    }}>{hit}</mark>
      {after}
    </>;
}
const FAQ_STYLES = <style>{`
    @keyframes bk-overlay-in { from { opacity: 0; } to { opacity: 1; } }
    @keyframes bk-sheet-in   { from { transform: translateY(100%); } to { transform: translateY(0); } }
    @keyframes faq-expand    { from { opacity: 0; transform: translateY(-2px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes faq-page-in   { from { opacity: 0; transform: translateX(8px); } to { opacity: 1; transform: translateX(0); } }
  `}</style>;
const FAQContext = React.createContext({
  openFaq: () => {},
  _open: false,
  _alvo: null,
  _close: () => {}
});
function FAQProvider({
  children
}) {
  const [open, setOpen] = useStateFAQ(false);
  const [alvo, setAlvo] = useStateFAQ(null);
  const openFaq = React.useCallback(pergunta => {
    setAlvo(typeof pergunta === 'string' ? pergunta : null);
    setOpen(true);
  }, []);
  const closeFaq = React.useCallback(() => setOpen(false), []);
  return <FAQContext.Provider value={{
    openFaq,
    _open: open,
    _alvo: alvo,
    _close: closeFaq
  }}>
      {children}
      {FAQ_STYLES}
    </FAQContext.Provider>;
}
function FAQSheetMount() {
  const {
    _open,
    _alvo,
    _close
  } = React.useContext(FAQContext);
  return <FAQSheet open={_open} alvo={_alvo} onClose={_close} />;
}
function useFAQ() {
  const {
    openFaq
  } = React.useContext(FAQContext);
  return {
    openFaq
  };
}
Object.assign(window, {
  FAQSheet,
  FAQSheetMount,
  FAQProvider,
  useFAQ,
  FAQ_DATA
});