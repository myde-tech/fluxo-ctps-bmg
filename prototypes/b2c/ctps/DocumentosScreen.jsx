const {
  useState: useStateDOC,
  useEffect: useEffectDOC
} = React;
const DOC_ORGAOS = [{
  code: 'SSP',
  name: 'Secretaria de Segurança Pública',
  common: true
}, {
  code: 'DETRAN',
  name: 'Departamento Estadual de Trânsito',
  common: true
}, {
  code: 'PC',
  name: 'Polícia Civil',
  common: true
}, {
  code: 'PM',
  name: 'Polícia Militar',
  common: false
}, {
  code: 'PF',
  name: 'Polícia Federal',
  common: false
}, {
  code: 'IFP',
  name: 'Instituto Félix Pacheco (RJ)',
  common: false
}, {
  code: 'IIRGD',
  name: 'Instituto de Identificação RG. Dias (SP)',
  common: false
}, {
  code: 'CGPI',
  name: 'Coordenadoria Geral de Polícia de Identif.',
  common: false
}, {
  code: 'MAE',
  name: 'Ministério da Aeronáutica',
  common: false
}, {
  code: 'MEX',
  name: 'Ministério do Exército',
  common: false
}, {
  code: 'MMA',
  name: 'Ministério da Marinha',
  common: false
}, {
  code: 'CTPS',
  name: 'Carteira de Trabalho e Previdência Social',
  common: false
}, {
  code: 'OAB',
  name: 'Ordem dos Advogados do Brasil',
  common: false
}, {
  code: 'CRM',
  name: 'Conselho Regional de Medicina',
  common: false
}, {
  code: 'CREA',
  name: 'Conselho Regional de Engenharia',
  common: false
}];
function formatRgDOC(raw) {
  const cleaned = (raw || '').replace(/[^0-9Xx]/g, '').toUpperCase().slice(0, 9);
  if (cleaned.length <= 2) return cleaned;
  if (cleaned.length <= 5) return `${cleaned.slice(0, 2)}.${cleaned.slice(2)}`;
  if (cleaned.length <= 8) return `${cleaned.slice(0, 2)}.${cleaned.slice(2, 5)}.${cleaned.slice(5)}`;
  return `${cleaned.slice(0, 2)}.${cleaned.slice(2, 5)}.${cleaned.slice(5, 8)}-${cleaned.slice(8)}`;
}
function formatDateDOC(raw) {
  const d = (raw || '').replace(/\D/g, '').slice(0, 8);
  if (d.length <= 2) return d;
  if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`;
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
}
function isValidDateDOC(formatted) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(formatted || '');
  if (!m) return false;
  const dd = +m[1],
    mm = +m[2],
    yyyy = +m[3];
  if (mm < 1 || mm > 12) return false;
  if (dd < 1 || dd > 31) return false;
  if (yyyy < 1900) return false;
  const d = new Date(yyyy, mm - 1, dd);
  if (d.getFullYear() !== yyyy || d.getMonth() !== mm - 1 || d.getDate() !== dd) return false;
  if (d.getTime() > Date.now()) return false;
  return true;
}
function DocumentosScreen({
  onContinue,
  onBack,
  needsKeyboard,
  hiddenFields = []
}) {
  const isHidden = f => hiddenFields.includes(f);
  const [rg, setRg] = useStateDOC('');
  const [emissao, setEmissao] = useStateDOC('');
  const [emissaoTouched, setEmissaoTouched] = useStateDOC(false);
  const [orgao, setOrgao] = useStateDOC(null);
  const [uf, setUf] = useStateDOC('');
  const [orgaoSheetOpen, setOrgaoSheetOpen] = useStateDOC(false);
  const [ufSheetOpen, setUfSheetOpen] = useStateDOC(false);
  const rgDigits = rg.replace(/[^0-9Xx]/g, '');
  const rgValid = rgDigits.length >= 7;
  const emissaoValid = isValidDateDOC(emissao);
  const canContinue = rgValid && (isHidden('emissao') || emissaoValid) && (isHidden('orgao') || !!orgao) && (isHidden('uf') || !!uf);
  const handleInputFocus = (focused, mode) => {
    needsKeyboard && needsKeyboard(focused, mode);
  };
  return <div data-screen-label="08b Documentos" style={{
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--background)',
    position: 'relative'
  }}>
      {}
      <div style={{
      flex: 1,
      minHeight: 0,
      overflowY: 'auto',
      overflowX: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }}>
        {}
        <header style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '8px 20px',
        position: 'relative',
        minHeight: 48,
        flexShrink: 0
      }}>
          <button aria-label="Voltar" onClick={onBack} style={{
          position: 'absolute',
          left: 16,
          top: '50%',
          transform: 'translateY(-50%)',
          width: 36,
          height: 36,
          borderRadius: 999,
          border: 0,
          background: 'transparent',
          cursor: 'pointer',
          display: 'grid',
          placeItems: 'center',
          color: 'var(--foreground)'
        }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
          cursor: 'pointer',
          display: 'grid',
          placeItems: 'center',
          color: 'var(--foreground)'
        }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </button>
        </header>

        <div style={{
        padding: '12px 24px 8px',
        display: 'flex',
        flexDirection: 'column',
        gap: 22
      }}>
          <DPQuestionTitle title="Documento" subtitle="Informe os dados do seu documento de identidade (RG)" />

          <DPUnderlineInput label="Número do RG" value={rg} onChange={v => setRg(formatRgDOC(v))} placeholder="00.000.000-0" inputMode="text" onFocusChange={handleInputFocus} />

          {!isHidden('emissao') && <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 8
        }}>
            <DPUnderlineInput label="Data de emissão" value={emissao} onChange={v => {
            setEmissao(formatDateDOC(v));
            setEmissaoTouched(false);
          }} placeholder="DD/MM/AAAA" inputMode="numeric" onFocusChange={(focused, mode) => {
            handleInputFocus(focused, mode);
            if (!focused) setEmissaoTouched(true);
          }} />
            {emissaoTouched && emissao && !emissaoValid ? <span role="alert" style={{
            fontSize: 13,
            color: 'var(--destructive, #c0334a)',
            display: 'flex',
            alignItems: 'center',
            gap: 6
          }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v5" /><path d="M12 16h.01" />
                </svg>
                Data inválida. Confira o que está no seu RG.
              </span> : <span style={{
            fontSize: 13,
            color: 'var(--muted-foreground)'
          }}>
                Encontre essa data no canto inferior do seu RG.
              </span>}
          </div>}

          {}
          {!isHidden('orgao') && <DOCOrgaoSelect value={orgao} onClick={() => setOrgaoSheetOpen(true)} />}
          {!isHidden('uf') && <DOCUFSelect value={uf} onClick={() => setUfSheetOpen(true)} />}

          {}
          <div aria-hidden="true" style={{
          flexShrink: 0,
          height: 240
        }} />
        </div>
      </div>

      <DPCta disabled={!canContinue} onClick={() => canContinue && onContinue && onContinue({
      rg,
      emissao,
      orgao,
      uf
    })} label="Continuar" />

      {}
      <DOCOrgaoSheet open={orgaoSheetOpen} selected={orgao && orgao.code} onClose={() => setOrgaoSheetOpen(false)} onPick={o => {
      setOrgao(o);
      setOrgaoSheetOpen(false);
    }} />

      {}
      <ENUFSheet open={ufSheetOpen} selected={uf} onClose={() => setUfSheetOpen(false)} onPick={v => {
      setUf(v);
      setUfSheetOpen(false);
    }} />
    </div>;
}
function DOCOrgaoSelect({
  value,
  onClick
}) {
  const filled = !!value;
  return <div style={{
    position: 'relative',
    paddingTop: 20,
    display: 'flex',
    flexDirection: 'column'
  }}>
      <span style={{
      position: 'absolute',
      left: 0,
      top: filled ? 0 : 28,
      fontSize: filled ? 13 : 20,
      fontWeight: 500,
      letterSpacing: '.01em',
      color: 'var(--muted-foreground)',
      pointerEvents: 'none',
      transition: 'top .18s ease, font-size .18s ease'
    }}>Órgão emissor</span>
      <button type="button" onClick={onClick} style={{
      width: '100%',
      height: 44,
      padding: '0 0 6px',
      border: 0,
      background: 'transparent',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      cursor: 'pointer',
      textAlign: 'left',
      color: 'var(--foreground)'
    }}>
        <span style={{
        flex: 1,
        minWidth: 0,
        fontSize: 20,
        fontWeight: 500,
        letterSpacing: '-0.01em',
        color: filled ? 'var(--foreground)' : 'transparent',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }}>{filled ? value.code : 'placeholder'}</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{
        color: 'var(--muted-foreground)',
        flexShrink: 0
      }}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div style={{
      position: 'relative',
      height: 2,
      background: 'var(--border)',
      marginTop: -2
    }}>
        <div style={{
        position: 'absolute',
        inset: 0,
        background: 'var(--tenant-primary)',
        transform: 'scaleX(0)',
        transformOrigin: 'left center',
        transition: 'transform .22s cubic-bezier(.4,0,.2,1)'
      }} />
      </div>
    </div>;
}
function DOCUFSelect({
  value,
  onClick
}) {
  const filled = !!value;
  return <div style={{
    position: 'relative',
    paddingTop: 20,
    display: 'flex',
    flexDirection: 'column'
  }}>
      <span style={{
      position: 'absolute',
      left: 0,
      top: filled ? 0 : 28,
      fontSize: filled ? 13 : 20,
      fontWeight: 500,
      letterSpacing: '.01em',
      color: 'var(--muted-foreground)',
      pointerEvents: 'none',
      transition: 'top .18s ease, font-size .18s ease'
    }}>Estado de emissão</span>
      <button type="button" onClick={onClick} style={{
      width: '100%',
      height: 44,
      padding: '0 0 6px',
      border: 0,
      background: 'transparent',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      cursor: 'pointer',
      textAlign: 'left',
      color: 'var(--foreground)'
    }}>
        <span style={{
        flex: 1,
        minWidth: 0,
        fontSize: 20,
        fontWeight: 500,
        letterSpacing: '-0.01em',
        color: filled ? 'var(--foreground)' : 'transparent'
      }}>{filled ? value : 'placeholder'}</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{
        color: 'var(--muted-foreground)',
        flexShrink: 0
      }}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div style={{
      position: 'relative',
      height: 2,
      background: 'var(--border)',
      marginTop: -2
    }}>
        <div style={{
        position: 'absolute',
        inset: 0,
        background: 'var(--tenant-primary)',
        transform: 'scaleX(0)',
        transformOrigin: 'left center',
        transition: 'transform .22s cubic-bezier(.4,0,.2,1)'
      }} />
      </div>
    </div>;
}
function DOCOrgaoSheet({
  open,
  onClose,
  onPick,
  selected
}) {
  const [q, setQ] = useStateDOC('');
  useEffectDOC(() => {
    if (open) setQ('');
  }, [open]);
  if (!open) return null;
  const query = q.trim().toLowerCase();
  const list = query ? DOC_ORGAOS.filter(o => o.code.toLowerCase().includes(query) || o.name.toLowerCase().includes(query)) : DOC_ORGAOS;
  const common = list.filter(o => o.common);
  const outros = list.filter(o => !o.common);
  return <div role="dialog" aria-modal="true" onClick={onClose} style={{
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
      top: 'var(--bk-sheet-top, 132px)',
      background: 'var(--background)',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 -8px 24px -8px rgb(10 19 32 / 0.15)',
      animation: 'bk-sheet-in .26s cubic-bezier(.32,.72,0,1)',
      overflow: 'hidden',
      paddingBottom: 12
    }}>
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
        }}>
            Órgão emissor
          </h2>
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
          padding: 0
        }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18" /><path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div style={{
        padding: '0 20px 12px',
        flexShrink: 0
      }}>
          <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          height: 44,
          padding: '0 14px',
          background: 'var(--muted)',
          borderRadius: 12
        }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{
            color: 'var(--muted-foreground)',
            flexShrink: 0
          }}>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Buscar por sigla ou nome" style={{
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
          </div>
        </div>

        <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '4px 12px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: 16
      }}>
          {list.length === 0 && <div style={{
          padding: '32px 16px',
          textAlign: 'center',
          color: 'var(--muted-foreground)',
          fontSize: 14
        }}>
              Nenhum órgão encontrado para "<b>{q}</b>".
            </div>}
          {common.length > 0 && <DOCOrgaoGroup title="Mais comuns" items={common} selected={selected} onPick={onPick} />}
          {outros.length > 0 && <DOCOrgaoGroup title={common.length > 0 ? 'Outros' : null} items={outros} selected={selected} onPick={onPick} />}
        </div>
      </div>
    </div>;
}
function DOCOrgaoGroup({
  title,
  items,
  selected,
  onPick
}) {
  return <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 12
  }}>
      {title && <div style={{
      padding: '0 8px',
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: '.06em',
      color: 'var(--muted-foreground)',
      textTransform: 'uppercase'
    }}>{title}</div>}
      {items.map(o => {
      const isSel = o.code === selected;
      return <button key={o.code} type="button" onClick={() => onPick(o)} style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '14px 16px',
        minHeight: 64,
        border: `1.5px solid ${isSel ? 'var(--tenant-primary)' : 'var(--border)'}`,
        borderRadius: 16,
        background: isSel ? 'color-mix(in oklab, var(--tenant-primary), transparent 92%)' : 'var(--background)',
        color: 'var(--foreground)',
        fontFamily: 'inherit',
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'background .15s, border-color .15s'
      }}>
            <span style={{
          flexShrink: 0,
          minWidth: 56,
          height: 36,
          padding: '0 8px',
          borderRadius: 10,
          background: isSel ? 'var(--background)' : 'var(--muted)',
          display: 'grid',
          placeItems: 'center',
          color: isSel ? 'var(--tenant-primary)' : 'var(--foreground)',
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: 0,
          fontFamily: 'var(--font-mono, monospace)',
          transition: 'background .15s, color .15s'
        }}>{o.code}</span>
            <div style={{
          flex: 1,
          minWidth: 0,
          fontSize: 14,
          fontWeight: 500,
          letterSpacing: '-0.005em',
          lineHeight: 1.3,
          color: 'var(--foreground)'
        }}>{o.name}</div>
            <span style={{
          width: 22,
          height: 22,
          borderRadius: 999,
          border: `1.5px solid ${isSel ? 'var(--tenant-primary)' : 'var(--border)'}`,
          background: isSel ? 'var(--tenant-primary)' : 'transparent',
          display: 'grid',
          placeItems: 'center',
          color: 'var(--tenant-primary-foreground)',
          flexShrink: 0,
          transition: 'all .15s'
        }}>
              {isSel && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>}
            </span>
          </button>;
    })}
    </div>;
}
Object.assign(window, {
  DocumentosScreen
});