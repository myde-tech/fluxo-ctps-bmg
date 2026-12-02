const {
  useState: useCOS
} = React;
const CTPS_OFFER = {
  valor: 'R$ 11.326,32',
  parcelas: 24,
  parcelaValor: 'R$ 612,54',
  taxa: '1.91% a.m.',
  validade: '20/07/2026'
};
const CTPS_TAXA_SEM_GARANTIA = '3.1% a.m.';
function firstNameOf(full) {
  if (!full) return '';
  const f = String(full).trim().split(/\s+/)[0] || '';
  if (!f) return '';
  return f.charAt(0).toUpperCase() + f.slice(1).toLowerCase();
}
function CtpsOfferSheet({
  userName,
  onContinue,
  comGarantia = true,
  aceite = null
}) {
  const {
    openFaq
  } = window.useFAQ ? window.useFAQ() : {
    openFaq: () => {}
  };
  const [infoOpen, setInfoOpen] = useCOS(false);
  const first = firstNameOf(userName) || 'Marcia';
  const offer = comGarantia ? CTPS_OFFER : {
    ...CTPS_OFFER,
    taxa: CTPS_TAXA_SEM_GARANTIA
  };
  const [cardLogo, setCardLogo] = useCOS(typeof window !== 'undefined' && window.__cardLogoOverride || null);
  React.useEffect(() => {
    const h = () => setCardLogo(window.__cardLogoOverride || null);
    window.addEventListener('logo-override-changed', h);
    return () => window.removeEventListener('logo-override-changed', h);
  }, []);
  return <div data-screen-label="01 Pré-oferta CTPS" style={{
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--background)',
    position: 'relative'
  }}>
      {}
      <div aria-hidden="true" style={{
      position: 'absolute',
      left: 0,
      right: 0,
      top: -54,
      height: 54,
      background: 'var(--background)',
      pointerEvents: 'none'
    }} />

      {}
      <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '12px 20px 8px',
      position: 'relative',
      flexShrink: 0
    }}>
        {typeof MarcaLogo === 'function' ? <MarcaLogo height={34} maxWidth={230} /> : <span style={{
        fontSize: 16,
        fontWeight: 700,
        letterSpacing: '-.01em',
        color: 'var(--tenant-primary)'
      }}>BMG</span>}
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
          {typeof IcHelp === 'function' ? <IcHelp size={18} /> : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>}
        </button>
      </header>

      {}
      <div style={{
      flex: 1,
      minHeight: 0,
      overflowY: 'auto',
      overflowX: 'hidden',
      padding: '10px 20px 12px',
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }}>
        {}
        <section style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        animation: 'fadeSlideUp .42s ease-out'
      }}>
          <h1 style={{
          margin: 0,
          fontSize: 24,
          fontWeight: 700,
          lineHeight: 1.18,
          letterSpacing: '-0.02em',
          color: 'var(--foreground)',
          textWrap: 'pretty'
        }}>
            Olá, {first}.
          </h1>
          <p style={{
          margin: 0,
          fontSize: 15,
          lineHeight: 1.45,
          color: 'var(--muted-foreground)',
          textWrap: 'pretty'
        }}>
            Sua proposta está pronta. Confira as condições estimadas antes
            de seguir.
          </p>
        </section>

        {}
        <section aria-label="Pré-oferta" style={{
        background: 'var(--background)',
        border: '1px solid var(--border)',
        borderRadius: 16,
        boxShadow: '0 6px 14px -8px rgba(10,19,32,.10), 0 1px 2px rgba(10,19,32,.04)',
        padding: '14px 16px 12px',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        animation: 'fadeSlideUp .52s ease-out'
      }}>
          {}
          <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12
        }}>
            {typeof MarcaLogo === 'function' ? <MarcaLogo height={cardLogo ? 26 : 20} src={cardLogo} maxWidth={cardLogo ? 120 : 150} /> : <span style={{
            fontSize: 13,
            fontWeight: 700,
            color: 'var(--tenant-primary)'
          }}>BMG</span>}
            {comGarantia && <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            height: 26,
            padding: '0 10px',
            borderRadius: 999,
            background: 'var(--muted)',
            border: '1px solid var(--border)',
            fontSize: 11.5,
            fontWeight: 600,
            color: 'var(--foreground)',
            whiteSpace: 'nowrap',
            flexShrink: 0
          }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                Com garantias
              </span>}
          </div>

          {}
          <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          columnGap: 12,
          rowGap: 4
        }}>
            <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 3,
            minWidth: 0
          }}>
              <span style={{
              fontSize: 12.5,
              color: 'var(--muted-foreground)',
              letterSpacing: '.01em'
            }}>Valor do empréstimo</span>
              <span style={{
              fontSize: 17,
              fontWeight: 700,
              color: 'var(--foreground)',
              letterSpacing: '-0.01em',
              fontVariantNumeric: 'tabular-nums',
              whiteSpace: 'nowrap'
            }}>{offer.valor}</span>
            </div>
            <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 3,
            minWidth: 0
          }}>
              <span style={{
              fontSize: 12.5,
              color: 'var(--muted-foreground)',
              letterSpacing: '.01em'
            }}>Pagamento</span>
              <span style={{
              fontSize: 17,
              fontWeight: 700,
              color: 'var(--foreground)',
              letterSpacing: '-0.01em',
              fontVariantNumeric: 'tabular-nums',
              whiteSpace: 'nowrap'
            }}>{offer.parcelas}x de {offer.parcelaValor}</span>
              <span style={{
              fontSize: 12.5,
              color: 'var(--muted-foreground)',
              fontVariantNumeric: 'tabular-nums',
              marginTop: 2
            }}>Taxa de {offer.taxa}</span>
            </div>
          </div>

          <div style={{
          paddingTop: 10,
          borderTop: '1px solid var(--border)',
          fontSize: 12.5,
          color: 'var(--muted-foreground)',
          letterSpacing: '.01em'
        }}>
            Válida até {offer.validade}
          </div>
        </section>

        {}
        <section role="note" style={{
        background: 'var(--warning-bg)',
        border: '1px solid var(--warning-border)',
        borderRadius: 14,
        padding: '14px 14px',
        display: 'grid',
        gridTemplateColumns: 'auto 1fr',
        columnGap: 10,
        alignItems: 'start',
        animation: 'fadeSlideUp .62s ease-out'
      }}>
          <div style={{
          color: 'var(--warning-fg)',
          flexShrink: 0,
          marginTop: 1,
          display: 'grid',
          placeItems: 'center'
        }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 4
        }}>
            <span style={{
            fontSize: 13.5,
            fontWeight: 700,
            color: 'var(--warning-fg)',
            letterSpacing: '-.005em'
          }}>
              Este valor é uma estimativa.
            </span>
            <span style={{
            fontSize: 12.5,
            lineHeight: 1.5,
            color: 'var(--warning-fg)'
          }}>
              A proposta final depende de análises e as condições podem mudar.
            </span>
            <button type="button" onClick={() => setInfoOpen(v => !v)} aria-expanded={infoOpen} style={{
            alignSelf: 'flex-start',
            marginTop: 4,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            background: 'transparent',
            border: 0,
            padding: 0,
            fontFamily: 'inherit',
            fontSize: 12.5,
            fontWeight: 700,
            color: 'var(--warning-fg)',
            textDecoration: 'underline',
            textUnderlineOffset: 2,
            cursor: 'pointer'
          }}>
              {infoOpen ? 'Ver menos' : 'Saiba mais'}
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{
              transform: infoOpen ? 'rotate(180deg)' : 'none',
              transition: 'transform .22s ease'
            }}>
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {infoOpen && <div style={{
            marginTop: 12,
            paddingTop: 14,
            borderTop: '1px solid var(--warning-border)',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            animation: 'fadeSlideUp .26s ease-out'
          }}>
                <span style={{
              fontSize: 13.5,
              fontWeight: 700,
              color: 'var(--warning-fg)',
              letterSpacing: '-.005em'
            }}>
                  Por que esta oferta pode mudar?
                </span>
                <span style={{
              fontSize: 12.5,
              lineHeight: 1.5,
              color: 'var(--warning-fg)'
            }}>
                  O valor que você viu na CTPS Digital é uma pré-oferta — uma
                  estimativa gerada antes da análise.
                </span>

                <div style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 10
            }}>
                  <span style={{
                flexShrink: 0,
                color: 'var(--warning-fg)',
                display: 'inline-grid',
                placeItems: 'center',
                marginTop: 1
              }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  </span>
                  <span style={{
                fontSize: 12.5,
                lineHeight: 1.5,
                color: 'var(--warning-fg)'
              }}>
                    Ao acessar o link e autorizar, a instituição financeira verifica
                    sua margem consignável e as condições de crédito.
                  </span>
                </div>

                <div style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 10
            }}>
                  <span style={{
                flexShrink: 0,
                color: 'var(--warning-fg)',
                display: 'inline-grid',
                placeItems: 'center',
                marginTop: 1
              }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m18 2 4 4-4 4" /><path d="M2 6h16" />
                      <path d="m6 22-4-4 4-4" /><path d="M22 18H6" />
                    </svg>
                  </span>
                  <span style={{
                fontSize: 12.5,
                lineHeight: 1.5,
                color: 'var(--warning-fg)'
              }}>
                    Após a análise, a oferta pode ser <strong style={{
                  fontWeight: 700
                }}>mantida</strong>,{' '}
                    <strong style={{
                  fontWeight: 700
                }}>ajustada</strong> ou ficar{' '}
                    <strong style={{
                  fontWeight: 700
                }}>indisponível</strong>.
                  </span>
                </div>

                <span style={{
              paddingTop: 12,
              borderTop: '1px solid var(--warning-border)',
              fontSize: 12,
              lineHeight: 1.5,
              color: 'var(--warning-fg)',
              opacity: .85
            }}>
                  As condições finais são definidas pela instituição financeira ao
                  concluir a verificação.
                </span>
              </div>}
          </div>
        </section>
      </div>

      {}
      <div style={{
      flexShrink: 0,
      padding: '8px 20px 26px',
      background: 'var(--background)'
    }}>
        {aceite && <p style={{
        margin: '0 2px 12px',
        fontSize: 11,
        lineHeight: 1.5,
        textAlign: 'center',
        color: 'var(--muted-foreground)',
        textWrap: 'pretty'
      }}>{aceite}</p>}
        <button type="button" onClick={onContinue} style={{
        width: '100%',
        height: 50,
        borderRadius: 999,
        border: 0,
        background: 'var(--tenant-button)',
        color: 'var(--tenant-button-foreground)',
        fontFamily: 'inherit',
        fontWeight: 600,
        fontSize: 16,
        letterSpacing: '-0.01em',
        cursor: 'pointer',
        boxShadow: 'var(--shadow-lg)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        transition: 'all .18s ease'
      }} onMouseEnter={e => {
        e.currentTarget.style.background = 'color-mix(in oklab, var(--tenant-button), #fff 10%)';
      }} onMouseLeave={e => {
        e.currentTarget.style.background = 'var(--tenant-button)';
      }}>
          Ver ofertas
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>;
}
Object.assign(window, {
  CtpsOfferSheet
});