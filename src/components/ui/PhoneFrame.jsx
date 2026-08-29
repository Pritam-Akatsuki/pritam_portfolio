// CSS-only phone chrome (no screenshot asset needed) — wraps `children` as the on-screen content.
export default function PhoneFrame({ color = 'var(--yellow)', size = 'md', children }) {
  const dims = size === 'lg'
    ? { w: 240, h: 490 }
    : { w: 160, h: 328 };

  return (
    <div style={{
      width: dims.w,
      height: dims.h,
      borderRadius: '34px',
      background: 'var(--dark4)',
      border: '1px solid var(--border)',
      padding: '10px',
      boxShadow: `0 20px 60px ${color}22, inset 0 0 0 1px rgba(255,255,255,0.03)`,
      flexShrink: 0,
      position: 'relative',
    }}>
      <div style={{
        width: '100%', height: '100%',
        borderRadius: '24px',
        overflow: 'hidden',
        background: `linear-gradient(160deg, ${color}22, var(--dark3) 60%)`,
        position: 'relative',
      }}>
        {/* Notch */}
        <div style={{
          position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
          width: '46%', height: '18px',
          background: 'var(--dark4)',
          borderBottomLeftRadius: '12px',
          borderBottomRightRadius: '12px',
          zIndex: 2,
        }} />
        <div style={{
          width: '100%', height: '100%',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          padding: '28px 14px 14px',
          boxSizing: 'border-box',
          textAlign: 'center',
        }}>
          {children}
        </div>
      </div>
    </div>
  );
}
