import { useEffect } from 'react'

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer) 
  }, [onClose])

  const colors = { success: '#4caf50', error: '#f44336', info: '#2196f3' }

  return (
    <div style={{
      position: 'fixed', bottom: '24px', right: '24px',
      backgroundColor: colors[type] || colors.info,
      color: '#fff', padding: '12px 20px', borderRadius: '8px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
      zIndex: 9999, fontSize: '14px',
      display: 'flex', alignItems: 'center', gap: '12px'
    }}>
      {message}
      <span onClick={onClose} style={{ cursor: 'pointer', fontWeight: 'bold' }}>✕</span>
    </div>
  )
}