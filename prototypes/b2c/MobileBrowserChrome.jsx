function MobileBrowserChrome({
  visible = true,
  url = 'example.com',
  flashOnUrlChange = false,
  children
}) {
  const [flash, setFlash] = React.useState(false);
  const prevUrl = React.useRef(url);
  React.useEffect(() => {
    if (!flashOnUrlChange) {
      prevUrl.current = url;
      return;
    }
    if (prevUrl.current === url) return;
    prevUrl.current = url;
    setFlash(true);
    const t = setTimeout(() => setFlash(false), 520);
    return () => clearTimeout(t);
  }, [url, flashOnUrlChange]);
  if (!visible) {
    return <div style={{
      height: '100%'
    }}>{children}</div>;
  }
  const chromeBg = '#F1F3F4';
  const pillBg = '#E0E2E5';
  const pillFg = '#202124';
  const iconFg = '#5F6368';
  const TOP_H = 56;
  return <div style={{
    position: 'relative',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--background)'
  }}>
      {}
      <div style={{
      height: TOP_H,
      flexShrink: 0,
      background: chromeBg,
      display: 'flex',
      alignItems: 'center',
      padding: '0 12px',
      borderBottom: '0.5px solid rgba(0,0,0,0.08)'
    }}>
        <div style={{
        flex: 1,
        height: 40,
        borderRadius: 999,
        background: pillBg,
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px 0 20px',
        position: 'relative',
        animation: flash ? 'urlFlip .52s ease-out' : 'none'
      }}>
          <span key={url} style={{
          flex: 1,
          textAlign: 'center',
          fontSize: 15,
          fontWeight: 400,
          color: pillFg,
          letterSpacing: '-0.005em',
          fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          paddingRight: 24,
          animation: flash ? 'fadeSlideUp .34s ease-out' : 'none'
        }}>{url}</span>
          <button type="button" style={{
          position: 'absolute',
          right: 10,
          top: '50%',
          transform: 'translateY(-50%)',
          width: 28,
          height: 28,
          border: 0,
          background: 'transparent',
          display: 'grid',
          placeItems: 'center',
          cursor: 'pointer',
          padding: 0
        }}>
            <ShareIosIcon size={18} color={iconFg} />
          </button>
        </div>
      </div>

      {}
      <div style={{
      flex: 1,
      minHeight: 0,
      position: 'relative',
      overflow: 'hidden'
    }}>
        {children}
      </div>
    </div>;
}
function ShareIosIcon({
  size = 18,
  color = '#5F6368'
}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 4v12" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <path d="m8 7 4-4 4 4" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 11H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-1" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>;
}
Object.assign(window, {
  MobileBrowserChrome
});