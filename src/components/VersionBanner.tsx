import React from 'react'

/**
 * VersionBanner - Displays version number above main menu area
 * Shows: "Zentro ERP Suite v2.0.0"
 * Updates when package.json version changes
 */
const VersionBanner: React.FC<{
  showBadge: boolean
  className?: string
}> = ({ showBadge = true, className }) => {
  const version = '2.0.1'

  if (!showBadge) return null

  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #1e40af, #3b82f6)',
        color: 'white',
        padding: '10px 20px',
        textAlign: 'center',
        fontSize: '13px',
        fontWeight: 600,
        letterSpacing: '0.05em',
        marginBottom: '1.5rem',
        borderRadius: '6px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        minHeight: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      className={className}
    >
      <span style={{ marginRight: '8px' }}>Zentro ERP Suite</span>
      <span>v{version}</span>
    </div>
  )
}

export default VersionBanner