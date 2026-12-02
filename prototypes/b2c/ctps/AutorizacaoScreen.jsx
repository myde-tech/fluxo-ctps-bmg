const {
  useState: useStateAZ,
  useEffect: useEffectAZ
} = React;
function offerLogoSrc(offer) {
  if (offer && offer.id === 'bradesco') {
    return window.resolveAsset ? window.resolveAsset('assets/banco-bradesco-icon.svg') : 'assets/banco-bradesco-icon.svg';
  }
  return window.resolveAsset ? window.resolveAsset(offer.logo) : offer.logo;
}
function AutorizacaoScreen({
  offer,
  variant = 'steps',
  state = 'idle',
  generateMs = 2600,
  onAuthorize,
  onReturned,
  onBack
}) {
  const o = offer || {
    bank: 'Banco C6',
    logo: 'assets/banco-c6.svg',
    valor: 3240
  };
  const [generating, setGenerating] = useStateAZ(state === 'idle');
  useEffectAZ(() => {
    if (state !== 'idle') {
      setGenerating(false);
      return;
    }
    setGenerating(true);
    const t = setTimeout(() => setGenerating(false), generateMs);
    return () => clearTimeout(t);
  }, [state, generateMs]);
  if (state === 'waiting') {
    return <WaitingForReturn offer={o} onReturned={onReturned} onBack={onBack} />;
  }
  if (generating) {
    return <GeneratingLink offer={o} onBack={onBack} />;
  }
  if (variant === 'outcome') return <OutcomeVariant offer={o} onAuthorize={onAuthorize} onBack={onBack} />;
  if (variant === 'minimal') return <MinimalVariant offer={o} onAuthorize={onAuthorize} onBack={onBack} />;
  return <StepsVariant offer={o} onAuthorize={onAuthorize} onBack={onBack} />;
}
function GeneratingLink({
  offer,
  onBack
}) {
  return <AzChrome onBack={onBack}>
      <div style={{
      flex: 1,
      padding: '4px 24px 20px',
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      alignItems: 'center',
      justifyContent: 'center'
    }}>
        {}
        <div style={{
        width: 88,
        height: 88,
        borderRadius: '50%',
        background: 'var(--muted)',
        display: 'grid',
        placeItems: 'center',
        position: 'relative'
      }}>
          <div style={{
          position: 'absolute',
          inset: 10,
          borderRadius: '50%',
          background: '#fff',
          border: '1px solid var(--border)',
          display: 'grid',
          placeItems: 'center',
          overflow: 'hidden'
        }}>
            <img src={offerLogoSrc(offer)} alt="" style={{
            width: '62%',
            height: '62%',
            objectFit: 'contain'
          }} />
          </div>
          {}
          <div style={{
          position: 'absolute',
          bottom: -4,
          right: -4,
          width: 28,
          height: 28,
          borderRadius: '50%',
          background: 'var(--tenant-primary)',
          color: 'var(--tenant-primary-foreground)',
          display: 'grid',
          placeItems: 'center',
          border: '3px solid var(--background)'
        }}>
            <Spinner size={14} stroke={2.4} />
          </div>
        </div>

        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        textAlign: 'center',
        maxWidth: 300
      }}>
          <h1 style={{
          margin: 0,
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: '-0.02em',
          color: 'var(--foreground)',
          lineHeight: 1.2,
          textWrap: 'pretty'
        }}>Estamos gerando seu link</h1>
          <p style={{
          margin: 0,
          fontSize: 14,
          color: 'var(--muted-foreground)',
          lineHeight: 1.5
        }}>
            Aguarde um instante enquanto preparamos seu acesso seguro ao {offer.bank}.
          </p>
        </div>
      </div>

      <div style={{
      padding: '12px 20px 36px',
      flexShrink: 0,
      background: 'var(--background)'
    }}>
        <div style={{
        textAlign: 'center',
        marginBottom: 10,
        fontSize: 11.5,
        color: 'var(--muted-foreground)'
      }}>
          Leva menos de 2 minutos
        </div>
        <LoadingCTA>Gerando link…</LoadingCTA>
      </div>
    </AzChrome>;
}
function LoadingCTA({
  children
}) {
  return <button disabled aria-busy="true" style={{
    width: '100%',
    height: 52,
    borderRadius: 999,
    border: 0,
    background: 'var(--muted)',
    color: 'var(--muted-foreground)',
    fontFamily: 'inherit',
    fontSize: 16,
    fontWeight: 600,
    letterSpacing: '-0.01em',
    cursor: 'not-allowed',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10
  }}>
      <Spinner size={18} stroke={2.4} />
      <span>{children}</span>
    </button>;
}
function Spinner({
  size = 18,
  stroke = 2.2
}) {
  return <>
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{
      animation: 'az-spin .8s linear infinite',
      flexShrink: 0
    }}>
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth={stroke} />
        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" />
      </svg>
      <style>{`@keyframes az-spin { to { transform: rotate(360deg); } }`}</style>
    </>;
}
function AzChrome({
  children,
  onBack
}) {
  const {
    openFaq
  } = window.useFAQ ? window.useFAQ() : {
    openFaq: () => {}
  };
  return <div data-screen-label="04 Autorizacao" style={{
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--background)'
  }}>
      <div style={{
      flex: 1,
      minHeight: 0,
      overflowY: 'auto',
      overflowX: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <header style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '12px 20px 12px',
        position: 'relative'
      }}>
        {onBack && <button aria-label="Voltar" onClick={onBack} style={{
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
          </button>}
        <MarcaLogo height={28} />
        <button aria-label="Ajuda" onClick={openFaq} style={{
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
      {children}
      </div>
    </div>;
}
function BankBadge({
  offer,
  size = 32
}) {
  return <div style={{
    width: size,
    height: size,
    borderRadius: '50%',
    background: '#fff',
    border: '1px solid var(--border)',
    display: 'grid',
    placeItems: 'center',
    overflow: 'hidden',
    flexShrink: 0
  }}>
      <img src={offerLogoSrc(offer)} alt="" style={{
      width: '78%',
      height: '78%',
      objectFit: 'contain'
    }} />
    </div>;
}
function PrimaryCTA({
  children,
  onClick,
  external = true
}) {
  return <button onClick={onClick} style={{
    width: '100%',
    height: 52,
    borderRadius: 999,
    border: 0,
    background: 'var(--tenant-button)',
    color: 'var(--tenant-button-foreground)',
    fontFamily: 'inherit',
    fontSize: 16,
    fontWeight: 600,
    letterSpacing: '-0.01em',
    cursor: 'pointer',
    boxShadow: 'var(--shadow-lg)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    transition: 'background .2s'
  }} onMouseEnter={e => {
    e.currentTarget.style.background = 'color-mix(in oklab, var(--tenant-button), #fff 10%)';
  }} onMouseLeave={e => {
    e.currentTarget.style.background = 'var(--tenant-button)';
  }}>
      <span>{children}</span>
      {external && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 3h6v6" /><path d="M10 14 21 3" />
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        </svg>}
    </button>;
}
function StepsVariant({
  offer,
  onAuthorize,
  onBack
}) {
  return <AzChrome onBack={onBack}>
      <div style={{
      flex: 1,
      padding: '4px 24px 20px',
      display: 'flex',
      flexDirection: 'column',
      gap: 22
    }}>
        {}
        <div style={{
        background: 'var(--muted)',
        borderRadius: 16,
        padding: '12px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: 12
      }}>
          <BankBadge offer={offer} size={36} />
          <div style={{
          display: 'flex',
          flexDirection: 'column',
          lineHeight: 1.25
        }}>
            <span style={{
            fontSize: 11,
            color: 'var(--muted-foreground)',
            textTransform: 'uppercase',
            letterSpacing: '.06em',
            fontWeight: 600
          }}>
              Sua oferta em
            </span>
            <span style={{
            fontSize: 15,
            fontWeight: 600,
            color: 'var(--foreground)'
          }}>
              {offer.bank}
            </span>
          </div>
          <span style={{
          marginLeft: 'auto',
          fontSize: 15,
          fontWeight: 700,
          color: 'var(--foreground)',
          fontVariantNumeric: 'tabular-nums',
          letterSpacing: '-0.01em'
        }}>
            {brl(offer.valor).replace(/,\d{2}$/, '')}
          </span>
        </div>

        {}
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        textAlign: 'center',
        marginTop: 8
      }}>
          <h1 style={{
          margin: 0,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: '-0.02em',
          color: 'var(--foreground)',
          lineHeight: 1.2,
          textWrap: 'pretty'
        }}>Só falta o último passo</h1>
          <p style={{
          margin: 0,
          fontSize: 14,
          color: 'var(--muted-foreground)',
          lineHeight: 1.5,
          maxWidth: 300,
          alignSelf: 'center'
        }}>
            Libere o acesso no site do {offer.bank} para ver o valor exato e finalizar.
          </p>
        </div>

        {}
        <Stepper steps={[{
        label: 'Você está aqui',
        status: 'current'
      }, {
        label: `Autoriza no ${offer.bank}`,
        status: 'next'
      }, {
        label: 'Volta e assina',
        status: 'later'
      }]} />

        {}
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10
      }}>
          <TrustRow icon={<IconLock />} title="Conexão segura" sub="Seus dados viajam criptografados direto para o banco." />
          <TrustRow icon={<IconReturn />} title="Você volta automaticamente" sub="Ao terminar no banco, voltamos para você aqui." />
        </div>
      </div>

      {}
      <div style={{
      padding: '12px 20px 36px',
      flexShrink: 0,
      background: 'var(--background)'
    }}>
        <PrimaryCTA onClick={onAuthorize}>
          Liberar acesso no {offer.bank}
        </PrimaryCTA>
      </div>
    </AzChrome>;
}
function Stepper({
  steps
}) {
  return <div style={{
    display: 'flex',
    alignItems: 'flex-start',
    gap: 0,
    padding: '0 4px'
  }}>
      {steps.map((s, i) => <React.Fragment key={i}>
          <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8
      }}>
            <div style={{
          width: 28,
          height: 28,
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          background: s.status === 'current' ? 'var(--tenant-primary)' : s.status === 'done' ? 'var(--tenant-primary)' : 'var(--muted)',
          color: s.status === 'current' || s.status === 'done' ? 'var(--tenant-primary-foreground)' : 'var(--muted-foreground)',
          fontSize: 12,
          fontWeight: 700,
          border: s.status === 'next' ? '1.5px dashed var(--border)' : '0',
          transition: 'all .2s'
        }}>
              {s.status === 'done' ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg> : i + 1}
            </div>
            <span style={{
          fontSize: 11,
          lineHeight: 1.3,
          textAlign: 'center',
          color: s.status === 'current' ? 'var(--foreground)' : 'var(--muted-foreground)',
          fontWeight: s.status === 'current' ? 600 : 500,
          maxWidth: 84
        }}>{s.label}</span>
          </div>
          {i < steps.length - 1 && <div style={{
        flexShrink: 0,
        width: 18,
        height: 28,
        display: 'grid',
        placeItems: 'center'
      }}>
              <div style={{
          width: '100%',
          height: 2,
          borderRadius: 2,
          background: s.status === 'done' ? 'var(--tenant-primary)' : 'var(--border)'
        }} />
            </div>}
        </React.Fragment>)}
    </div>;
}
function TrustRow({
  icon,
  title,
  sub
}) {
  return <div style={{
    display: 'flex',
    gap: 12,
    alignItems: 'flex-start',
    padding: '4px 2px'
  }}>
      <div style={{
      width: 32,
      height: 32,
      flexShrink: 0,
      borderRadius: 8,
      background: 'color-mix(in oklab, var(--tenant-primary), transparent 92%)',
      color: 'var(--tenant-primary)',
      display: 'grid',
      placeItems: 'center'
    }}>{icon}</div>
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }}>
        <span style={{
        fontSize: 13.5,
        fontWeight: 600,
        color: 'var(--foreground)',
        letterSpacing: '-0.01em'
      }}>{title}</span>
        <span style={{
        fontSize: 12.5,
        color: 'var(--muted-foreground)',
        lineHeight: 1.4
      }}>{sub}</span>
      </div>
    </div>;
}
function OutcomeVariant({
  offer,
  onAuthorize,
  onBack
}) {
  return <AzChrome onBack={onBack}>
      <div style={{
      flex: 1,
      padding: '16px 24px 20px',
      display: 'flex',
      flexDirection: 'column',
      gap: 28,
      alignItems: 'center',
      justifyContent: 'center'
    }}>
        <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }}>
          <BankBadge offer={offer} size={28} />
          <span style={{
          fontSize: 14,
          fontWeight: 600,
          color: 'var(--foreground)'
        }}>{offer.bank}</span>
          <span style={{
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: '.06em',
          textTransform: 'uppercase',
          padding: '3px 8px',
          borderRadius: 999,
          background: 'var(--success-bg)',
          color: 'var(--success-fg)'
        }}>Pré-aprovado</span>
        </div>

        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        textAlign: 'center'
      }}>
          <span style={{
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '.08em',
          textTransform: 'uppercase',
          color: 'var(--muted-foreground)'
        }}>Até</span>
          <div style={{
          fontSize: 44,
          fontWeight: 700,
          color: 'var(--foreground)',
          letterSpacing: '-0.03em',
          fontVariantNumeric: 'tabular-nums',
          lineHeight: 1
        }}>
            {brl(offer.valor).replace(/,\d{2}$/, '')}
            <span style={{
            fontSize: 26,
            color: 'var(--muted-foreground)',
            fontWeight: 600
          }}>{brl(offer.valor).slice(-3)}</span>
          </div>
          <p style={{
          margin: '4px 0 0',
          fontSize: 13,
          color: 'var(--muted-foreground)',
          lineHeight: 1.5,
          maxWidth: 280,
          alignSelf: 'center'
        }}>
            Autorize o acesso aos seus dados no {offer.bank} para desbloquear a oferta real e finalizar em minutos.
          </p>
        </div>

        {}
        <InlineTimeline offer={offer} />
      </div>

      <div style={{
      padding: '12px 20px 36px',
      flexShrink: 0,
      background: 'var(--background)'
    }}>
        <PrimaryCTA onClick={onAuthorize}>
          Desbloquear oferta
        </PrimaryCTA>
        <div style={{
        textAlign: 'center',
        marginTop: 10,
        fontSize: 11.5,
        color: 'var(--muted-foreground)',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        width: '100%',
        justifyContent: 'center'
      }}>
          <IconLock size={12} />
          <span>Ambiente seguro · dados criptografados</span>
        </div>
      </div>
    </AzChrome>;
}
function InlineTimeline({
  offer
}) {
  const dots = [{
    label: 'Agora',
    active: true
  }, {
    label: offer.bank,
    active: false
  }, {
    label: 'Assinatura',
    active: false
  }];
  return <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 0,
    width: '100%',
    maxWidth: 300,
    alignSelf: 'center'
  }}>
      {dots.map((d, i) => <React.Fragment key={i}>
          <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6
      }}>
            <div style={{
          width: 10,
          height: 10,
          borderRadius: '50%',
          background: d.active ? 'var(--tenant-primary)' : 'var(--border)',
          boxShadow: d.active ? `0 0 0 4px color-mix(in oklab, var(--tenant-primary), transparent 85%)` : 'none'
        }} />
            <span style={{
          fontSize: 11,
          color: d.active ? 'var(--foreground)' : 'var(--muted-foreground)',
          fontWeight: d.active ? 600 : 500
        }}>
              {d.label}
            </span>
          </div>
          {i < dots.length - 1 && <div style={{
        flex: 1,
        height: 1.5,
        background: 'var(--border)',
        marginTop: -14
      }} />}
        </React.Fragment>)}
    </div>;
}
function MinimalVariant({
  offer,
  onAuthorize,
  onBack
}) {
  return <AzChrome onBack={onBack}>
      <div style={{
      flex: 1,
      padding: '4px 24px 20px',
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      alignItems: 'center',
      justifyContent: 'center'
    }}>
        {}
        <div style={{
        width: 88,
        height: 88,
        borderRadius: '50%',
        background: 'var(--muted)',
        display: 'grid',
        placeItems: 'center',
        position: 'relative'
      }}>
          <div style={{
          position: 'absolute',
          inset: 10,
          borderRadius: '50%',
          background: '#fff',
          border: '1px solid var(--border)',
          display: 'grid',
          placeItems: 'center',
          overflow: 'hidden'
        }}>
            <img src={offerLogoSrc(offer)} alt="" style={{
            width: '62%',
            height: '62%',
            objectFit: 'contain'
          }} />
          </div>
          <div style={{
          position: 'absolute',
          bottom: -4,
          right: -4,
          width: 28,
          height: 28,
          borderRadius: '50%',
          background: 'var(--tenant-primary)',
          color: 'var(--tenant-primary-foreground)',
          display: 'grid',
          placeItems: 'center',
          border: '3px solid var(--background)'
        }}>
            <IconLock size={13} stroke={2.4} />
          </div>
        </div>

        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        textAlign: 'center',
        maxWidth: 300
      }}>
          <h1 style={{
          margin: 0,
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: '-0.02em',
          color: 'var(--foreground)',
          lineHeight: 1.2,
          textWrap: 'pretty'
        }}>Autorize no {offer.bank} para ver sua oferta real</h1>
          <p style={{
          margin: 0,
          fontSize: 14,
          color: 'var(--muted-foreground)',
          lineHeight: 1.5
        }}>
            Vamos te levar para o site oficial do {offer.bank}. Quando terminar, é só voltar para esta aba — a gente te espera.
          </p>
        </div>
      </div>

      <div style={{
      padding: '12px 20px 36px',
      flexShrink: 0,
      background: 'var(--background)'
    }}>
        <div style={{
        textAlign: 'center',
        marginBottom: 10,
        fontSize: 11.5,
        color: 'var(--muted-foreground)'
      }}>
          Leva menos de 2 minutos
        </div>
        <PrimaryCTA onClick={onAuthorize}>
          Continuar no {offer.bank}
        </PrimaryCTA>
      </div>
    </AzChrome>;
}
function WaitingForReturn({
  offer,
  onReturned,
  onBack
}) {
  return <AzChrome onBack={onBack}>
      <div style={{
      flex: 1,
      padding: '12px 24px 20px',
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      alignItems: 'center',
      justifyContent: 'center'
    }}>
        {}
        <div style={{
        position: 'relative',
        width: 110,
        height: 110
      }}>
          <div style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          background: 'color-mix(in oklab, var(--tenant-primary), transparent 88%)',
          animation: 'az-pulse 1.8s ease-out infinite'
        }} />
          <div style={{
          position: 'absolute',
          inset: 12,
          borderRadius: '50%',
          background: 'color-mix(in oklab, var(--tenant-primary), transparent 80%)',
          animation: 'az-pulse 1.8s ease-out .4s infinite'
        }} />
          <div style={{
          position: 'absolute',
          inset: 26,
          borderRadius: '50%',
          background: '#fff',
          border: '1px solid var(--border)',
          display: 'grid',
          placeItems: 'center',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-sm)'
        }}>
            <img src={offerLogoSrc(offer)} alt="" style={{
            width: '62%',
            height: '62%',
            objectFit: 'contain'
          }} />
          </div>
        </div>

        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        textAlign: 'center',
        maxWidth: 300
      }}>
          <h1 style={{
          margin: 0,
          fontSize: 20,
          fontWeight: 700,
          color: 'var(--foreground)',
          letterSpacing: '-0.01em',
          lineHeight: 1.25
        }}>
            Aguardando confirmação do {offer.bank}
          </h1>
          <p style={{
          margin: 0,
          fontSize: 14,
          color: 'var(--muted-foreground)',
          lineHeight: 1.5
        }}>
            Continue a autorização na outra aba e depois volte aqui.
          </p>
        </div>

        <style>{`
          @keyframes az-pulse {
            0% { transform: scale(.85); opacity: .8; }
            100% { transform: scale(1.25); opacity: 0; }
          }
        `}</style>
      </div>

      <div style={{
      padding: '12px 20px 36px',
      flexShrink: 0,
      background: 'var(--background)',
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }}>
        <button onClick={onReturned} style={{
        width: '100%',
        height: 48,
        borderRadius: 999,
        border: '1px solid var(--border)',
        background: 'var(--background)',
        color: 'var(--foreground)',
        fontFamily: 'inherit',
        fontSize: 14.5,
        fontWeight: 600,
        cursor: 'pointer'
      }}>
          Já autorizei — continuar
        </button>
      </div>
    </AzChrome>;
}
function formatElapsed(s) {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `aguardando há ${m > 0 ? `${m}min ` : ''}${r}s`;
}
function IconLock({
  size = 16,
  stroke = 2
}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>;
}
function IconReturn({
  size = 16
}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 14 4 9l5-5" />
      <path d="M4 9h11a5 5 0 0 1 0 10h-4" />
    </svg>;
}
Object.assign(window, {
  AutorizacaoScreen
});