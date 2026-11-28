import { useState, useEffect } from 'react'
import { T } from '../theme.js'
import { REDDIT_DM, CONTACT_EMAIL } from '../data/links.js'
import { Mail, MessageCircle, ExternalLink } from 'lucide-react'

export default function Feedback() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const h = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [open])

  const linkStyle = {
    display: 'inline-block',
    background: T.blue,
    color: T.bg,
    borderRadius: 8,
    padding: '12px 24px',
    fontSize: 14,
    fontWeight: 'bold',
    textDecoration: 'none',
    transition: 'opacity 0.2s',
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        title="Feedback"
        style={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 1000,
          background: T.surf,
          border: `1px solid ${T.border}`,
          borderRadius: 50,
          width: 48,
          height: 48,
          color: T.muted,
          fontSize: 20,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 2px 12px rgba(0,0,0,0.4)',
          transition: 'all 0.2s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = T.text
          e.currentTarget.style.borderColor = T.blue
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = T.muted
          e.currentTarget.style.borderColor = T.border
        }}
      >
        <Mail size={18} />
      </button>

      {open && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false)
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2000,
            background: 'rgba(0,0,0,0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
          }}
        >
          <div
            style={{
              background: T.surf,
              border: `1px solid ${T.border}`,
              borderRadius: 16,
              padding: 32,
              maxWidth: 440,
              width: '100%',
              color: T.text,
              textAlign: 'center',
            }}
          >
            <div style={{ marginBottom: 12, display: 'flex', justifyContent: 'center' }}>
              <MessageCircle size={28} />
            </div>
            <h2 style={{ color: T.text, margin: '0 0 8px', fontSize: 20 }}>Feedback willkommen!</h2>
            <p style={{ color: T.muted, fontSize: 14, lineHeight: 1.6, margin: '0 0 24px' }}>
              Bugs gefunden? Ideen für neue Features? Du erreichst mich am besten über Reddit-DM oder per E-Mail.
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
              <a
                href={REDDIT_DM}
                target="_blank"
                rel="noreferrer"
                style={linkStyle}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '0.85'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = '1'
                }}
              >
                Reddit DM öffnen <ExternalLink size={13} style={{ verticalAlign: '-1px' }} />
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                style={{ ...linkStyle, background: T.surf2, color: T.text, border: `1px solid ${T.border}` }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '0.85'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = '1'
                }}
              >
                <Mail size={13} style={{ verticalAlign: '-2px' }} /> E-Mail schreiben
              </a>
            </div>
            <div style={{ marginTop: 16 }}>
              <button
                onClick={() => setOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: T.muted,
                  cursor: 'pointer',
                  fontSize: 13,
                }}
              >
                Abbrechen
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
