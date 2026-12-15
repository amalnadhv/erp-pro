import React from 'react'

/**
 * VersionBadge - Displays the application version
 * Usage: <VersionBadge /> or <VersionBadge className="right" />
 */
const VersionBadge: React.FC<{
  className?: string
  placement?: 'left' | 'center' | 'right'
}> = ({ className, placement = 'right' }) => {
  const version = '2.0.2'

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 20,
        right: 20,
        zIndex: 9999,
        background: 'rgba(255, 255, 255, 0.9)',
        border: '1px solid #e2e8f0',
        borderRadius: '6px',
        padding: '8px 12px',
        fontSize: '12px',
        color: '#64748b',
        fontFamily: 'Segoe UI, sans-serif',
      }}
      className={className}
    >
      <span>v{version}</span>
    </div>
  )
}

export default VersionBadge