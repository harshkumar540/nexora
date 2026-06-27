export default function ScanLine() {
  return (
    <>
      {/* Scan line */}
      <div
        className="animate-scan-line"
        style={{
          position: 'fixed',
          zIndex: 50,
          top: 0,
          left: 0,
          width: '100%',
          height: '2px',
          background: 'rgba(0, 210, 255, 0.06)',
          pointerEvents: 'none',
        }}
      />
      {/* Noise texture */}
      <div className="noise-overlay" />
    </>
  )
}
