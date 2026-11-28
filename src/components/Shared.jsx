import { useState, useEffect, useRef } from 'react'
import { T } from '../theme.js'
import { CONTACT_EMAIL } from '../data/links.js'
import { MAX_STATS, buildStatsExport, parseStatsInput, mergeStats } from '../utils/stats.js'
import { RotateCcw, Check, X, Trophy, Dumbbell, BookOpen, Repeat } from 'lucide-react'

export function ThemeToggle({ theme, onToggle }) {
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? 'Light-Modus einschalten' : 'Dark-Modus einschalten'}
      title={dark ? 'Light-Modus' : 'Dark-Modus'}
      style={{
        display: 'flex',
        flex: 'none',
        alignItems: 'center',
        justifyContent: 'center',
        width: 44,
        height: 44,
        borderRadius: 999,
        border: `1px solid ${T.border}`,
        background: T.surf,
        color: T.text,
        boxShadow: T.shadowSm,
        cursor: 'pointer',
        transition: 'background-color 0.12s ease, color 0.12s ease, border-color 0.12s ease',
      }}
    >
      {dark ? (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="square"
          strokeLinejoin="miter"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      ) : (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="square"
          strokeLinejoin="miter"
          aria-hidden="true"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  )
}

export function SiteFooter() {
  const footerLink = {
    color: T.muted,
    textDecoration: 'none',
    fontSize: 13,
  }
  return (
    <footer
      style={{
        marginTop: 48,
        borderTop: `1px solid ${T.border}`,
        padding: '28px 24px 40px',
      }}
    >
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
            marginBottom: 10,
          }}
        >
          <span style={{ color: T.text, fontSize: 14, fontWeight: 700, letterSpacing: '-0.01em' }}>openMedAT</span>
          <div style={{ display: 'flex', gap: 20 }}>
            <a href="https://github.com/laurinx1234/openmedat" target="_blank" rel="noreferrer" style={footerLink}>
              GitHub ↗
            </a>
          </div>
        </div>
        <p style={{ color: T.muted, fontSize: 12.5, lineHeight: 1.7, maxWidth: 720 }}>
          openMedAT ist ein inoffizielles Hobbyprojekt und steht in keiner Verbindung zur Medizinischen Universität,
          dem MedAT oder dessen Veranstaltern. Alle Inhalte dienen ausschließlich der privaten Übung. Irrtümer und
          Fehler vorbehalten.
        </p>
        <p style={{ color: T.muted, fontSize: 12.5, lineHeight: 1.7, marginTop: 6 }}>
          Bei Beschwerden oder rechtlichen Anliegen wende dich bitte an:{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: T.muted, textUnderlineOffset: 2 }}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </footer>
  )
}

export function useTimer(seconds, paused = false) {
  const [t, setT] = useState(seconds)
  const endRef = useRef(Date.now() + seconds * 1000)
  const leftRef = useRef(null)

  useEffect(() => {
    if (paused) {
      if (endRef.current != null) leftRef.current = endRef.current - Date.now()
      return
    }
    if (leftRef.current != null) {
      endRef.current = Date.now() + leftRef.current
      leftRef.current = null
    }
    const tick = () => setT(Math.max(0, Math.ceil((endRef.current - Date.now()) / 1000)))
    tick()
    const id = setInterval(tick, 250)
    return () => clearInterval(id)
  }, [paused])

  const reset = (s) => {
    leftRef.current = null
    endRef.current = Date.now() + s * 1000
    setT(s)
  }

  return [t, reset]
}

export function Card({ children, style = {} }) {
  return (
    <div style={{ background: T.surf, border: `1px solid ${T.border}`, borderRadius: 12, padding: 24, ...style }}>
      {children}
    </div>
  )
}

export function BackBtn({ onBack }) {
  return (
    <button
      onClick={onBack}
      style={{
        background: 'none',
        border: `1px solid ${T.border}`,
        borderRadius: 8,
        color: T.muted,
        cursor: 'pointer',
        padding: '8px 16px',
        fontSize: 13,
        marginBottom: 24,
        display: 'block',
      }}
    >
      ← Hauptmenü
    </button>
  )
}

export function ResumeBanner({ session, onResume, onDiscard, color = T.blue, label }) {
  if (!session) return null
  return (
    <div
      style={{
        background: `${color}15`,
        border: `1px solid ${color}`,
        borderRadius: 12,
        padding: '16px 20px',
        marginBottom: 20,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12,
        flexWrap: 'wrap',
      }}
    >
      <div style={{ flex: 1, minWidth: 200 }}>
        <div style={{ color, fontWeight: 'bold', marginBottom: 4 }}>
          <RotateCcw size={15} style={{ verticalAlign: '-2px' }} /> {label || 'Laufenden Test fortsetzen?'}
        </div>
        {session.detail && <div style={{ color: T.muted, fontSize: 13 }}>{session.detail}</div>}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          onClick={onResume}
          style={{
            background: color,
            border: 'none',
            borderRadius: 8,
            color: T.onAccent,
            cursor: 'pointer',
            padding: '10px 20px',
            fontSize: 14,
            fontWeight: 'bold',
          }}
        >
          Fortsetzen
        </button>
        <button
          onClick={onDiscard}
          style={{
            background: 'none',
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            color: T.muted,
            cursor: 'pointer',
            padding: '10px 16px',
            fontSize: 13,
          }}
        >
          Verwerfen
        </button>
      </div>
    </div>
  )
}

export function ProgressBar({ current, total, color = T.blue }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
      <span style={{ color: T.muted, fontSize: 13, minWidth: 60 }}>
        {current} / {total}
      </span>
      <div style={{ flex: 1, height: 4, background: T.surf2, borderRadius: 4 }}>
        <div
          style={{
            width: `${(current / total) * 100}%`,
            height: '100%',
            background: color,
            borderRadius: 4,
            transition: 'width 0.3s',
          }}
        />
      </div>
    </div>
  )
}

export function TimerBadge({ seconds }) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0')
  const s = String(seconds % 60).padStart(2, '0')
  const col = seconds < 30 ? T.red : seconds < 120 ? T.yellow : T.teal
  return (
    <span
      style={{
        color: col,
        fontSize: 15,
        border: `1px solid ${col}`,
        padding: '4px 12px',
        borderRadius: 6,
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      {m}:{s}
    </span>
  )
}

export function OptionBtn({ label, text, state, onClick, style = {} }) {
  const colors = {
    idle: [T.surf2, T.border, T.text],
    selected: [`${T.blue}22`, T.blue, T.text],
    correct: [`${T.green}22`, T.green, T.text],
    wrong: [`${T.red}22`, T.red, T.text],
  }
  const [bg, bc, tc] = colors[state] || colors.idle
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 12,
        width: '100%',
        background: bg,
        border: `1px solid ${bc}`,
        borderRadius: 10,
        color: tc,
        cursor: state === 'idle' || state === 'selected' ? 'pointer' : 'default',
        padding: '12px 16px',
        fontSize: 14,
        textAlign: 'left',
        marginBottom: 8,
        transition: 'all 0.15s',
        ...style,
      }}
    >
      <span style={{ color: T.yellow, minWidth: 22, fontWeight: 'bold', flexShrink: 0 }}>{label}</span>
      <span style={{ flex: 1 }}>{text}</span>
      {state === 'correct' && (
        <span style={{ color: T.green, marginLeft: 'auto', display: 'flex' }}>
          <Check size={16} />
        </span>
      )}
      {state === 'wrong' && (
        <span style={{ color: T.red, marginLeft: 'auto', display: 'flex' }}>
          <X size={16} />
        </span>
      )}
    </button>
  )
}

export function ResultScreen({ correct, total, onRetry, onBack }) {
  const pct = Math.round((correct / total) * 100)
  const col = pct >= 70 ? T.green : pct >= 50 ? T.yellow : T.red
  const msg =
    pct >= 85
      ? { text: 'Ausgezeichnet!', Icon: Trophy }
      : pct >= 70
        ? { text: 'Sehr gut!', Icon: Dumbbell }
        : pct >= 50
          ? { text: 'Solide Basis', Icon: BookOpen }
          : { text: 'Weiter üben!', Icon: Repeat }
  useEffect(() => {
    const h = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        onRetry()
      } else if (e.key === 'Escape') onBack()
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onRetry, onBack])
  return (
    <div style={{ textAlign: 'center', padding: '48px 0' }}>
      <div style={{ fontSize: 72, fontWeight: 'bold', color: col, marginBottom: 8 }}>{pct}%</div>
      <div style={{ color: T.muted, fontSize: 16, marginBottom: 8 }}>
        {correct} von {total} richtig
      </div>
      <div style={{ color: col, fontSize: 20, marginBottom: 24 }}>
        {msg.text} <msg.Icon size={20} style={{ verticalAlign: '-3px' }} />
      </div>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 16 }}>
        <button
          onClick={onRetry}
          style={{
            background: T.surf2,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            color: T.text,
            cursor: 'pointer',
            padding: '12px 28px',
            fontSize: 15,
          }}
        >
          Nochmal
        </button>
        <button
          onClick={onBack}
          style={{
            background: 'none',
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            color: T.muted,
            cursor: 'pointer',
            padding: '12px 28px',
            fontSize: 15,
          }}
        >
          Hauptmenü
        </button>
      </div>
      <div style={{ color: T.muted, fontSize: 12 }}>Enter → Nochmal · Esc → Hauptmenü</div>
    </div>
  )
}

export function KeyHint() {
  return (
    <div style={{ color: T.muted, fontSize: 12, marginTop: 8 }}>
      Taste drücken:{' '}
      {['a', 's', 'd', 'f', 'g'].map((k) => (
        <span
          key={k}
          style={{
            background: T.surf2,
            border: `1px solid ${T.border}`,
            borderRadius: 4,
            padding: '1px 6px',
            fontSize: 11,
            color: T.yellow,
            marginRight: 4,
          }}
        >
          {k}
        </span>
      ))}
    </div>
  )
}

export function SettingRow({ label, options, value, onChange }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ color: T.muted, fontSize: 13, marginBottom: 8 }}>{label}</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            style={{
              background: value === opt.value ? `${T.blue}25` : T.surf2,
              border: `1px solid ${value === opt.value ? T.blue : T.border}`,
              borderRadius: 8,
              color: value === opt.value ? T.blue : T.text,
              cursor: 'pointer',
              padding: '8px 16px',
              fontSize: 14,
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}

// ─── Keyboard navigation for settings screens ─────────────────────────────────
// rows: 2D array of { action } objects. rows.length index = Start button.
// active: only attach keyboard handler when true (pass mode==='settings')
export function useSettingsKeyboard(rows, onStart, onBack, active, initialPos = [0, 0]) {
  const [pos, setPos] = useState(initialPos)
  const [kbActive, setKbActive] = useState(false)
  const ref = useRef({})
  // Always keep ref current so the handler sees latest values
  useEffect(() => {
    ref.current = { pos, rows, onStart, onBack, active }
  })

  useEffect(() => {
    if (!active) return // detach when not in settings mode
    const h = (e) => {
      const {
        pos: [r, c],
        rows,
        onStart,
        onBack,
      } = ref.current
      const maxRow = rows.length
      let nr = r,
        nc = c,
        moved = false

      if (['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) setKbActive(true)

      if (e.key === 'ArrowRight' && r < maxRow) {
        nc = Math.min(c + 1, rows[r].length - 1)
        moved = true
      } else if (e.key === 'ArrowLeft' && r < maxRow) {
        nc = Math.max(c - 1, 0)
        moved = true
      } else if (e.key === 'ArrowDown') {
        nr = Math.min(r + 1, maxRow)
        nc = nr < maxRow ? Math.min(c, rows[nr].length - 1) : 0
        moved = true
      } else if (e.key === 'ArrowUp') {
        nr = Math.max(r - 1, 0)
        nc = nr < maxRow ? Math.min(c, rows[nr].length - 1) : 0
        moved = true
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        if (r >= maxRow) onStart()
        else rows[r][c]?.action()
        return
      } else if (e.key === 'Escape') {
        onBack()
        return
      }

      if (moved) {
        e.preventDefault()
        setPos([nr, nc])
      }
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [active]) // re-attach/detach when active changes

  return {
    isFocused: (r, c) => kbActive && pos[0] === r && pos[1] === c,
    isStartFocused: () => kbActive && pos[0] >= rows.length,
  }
}

export function NavDots({ questions, answers, current, onGo, color }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 16 }}>
      {questions.map((_, i) => {
        const ans = answers[i]
        const isCur = i === current
        const col = isCur ? color : ans !== null ? `${color}88` : T.surf2
        const border = isCur ? color : ans !== null ? `${color}88` : T.border
        return (
          <button
            key={i}
            onClick={() => onGo(i)}
            style={{
              width: 28,
              height: 28,
              borderRadius: 6,
              background: col,
              border: `1px solid ${border}`,
              color: isCur ? T.onAccent : T.text,
              fontSize: 11,
              cursor: 'pointer',
              fontWeight: isCur ? 'bold' : 'normal',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {i + 1}
          </button>
        )
      })}
    </div>
  )
}

export function ScoreBar({ score, total, color }) {
  const pct = total > 0 ? Math.round((score / total) * 100) : 0
  return (
    <span style={{ color, fontSize: 14 }}>
      {score}/{total} <span style={{ color: T.muted }}>({pct}%)</span>
    </span>
  )
}

// ─── Statistics (localStorage) ──────────────────────────────────────────────────
const STATS_KEY = 'openmedat_stats'

export function saveStat(test, correct, total) {
  try {
    const existing = JSON.parse(localStorage.getItem(STATS_KEY) || '[]')
    existing.push({ test, date: new Date().toISOString(), correct, total })
    if (existing.length > MAX_STATS) existing.splice(0, existing.length - MAX_STATS)
    localStorage.setItem(STATS_KEY, JSON.stringify(existing))
  } catch (e) {
    /* localStorage not available */
  }
}

export function getStats() {
  try {
    return JSON.parse(localStorage.getItem(STATS_KEY) || '[]')
  } catch (e) {
    return []
  }
}

export function getStatsExportJson() {
  return JSON.stringify(buildStatsExport(getStats()), null, 2)
}

export async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch (e) {
    /* Fallback unten */
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.top = '-1000px'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch (e) {
    return false
  }
}

export function importStats(rawText, validTestIds) {
  const parsed = parseStatsInput(rawText, validTestIds)
  if (!parsed.ok) return parsed

  const merged = mergeStats(getStats(), parsed.entries)
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(merged.stats))
  } catch (e) {
    return { ok: false, error: 'Speichern fehlgeschlagen (Speicher voll?).' }
  }
  return {
    ok: true,
    imported: merged.imported,
    duplicates: merged.duplicates,
    rejected: parsed.rejected,
    trimmed: merged.trimmed,
  }
}

export function playBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.type = 'sine'
    osc.frequency.setValueAtTime(880, ctx.currentTime)
    osc.frequency.setValueAtTime(1100, ctx.currentTime + 0.15)
    gain.gain.setValueAtTime(0.3, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6)
    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + 0.6)
  } catch (e) {
    /* Audio not available */
  }
}

export { rnd, pick, shuffle } from '../utils/random.js'
export const OPTS = ['A', 'B', 'C', 'D', 'E']
export const KEYS = ['a', 's', 'd', 'f', 'g']
