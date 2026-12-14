import { useEffect, useState } from 'react'
import { CommandMenu } from './CommandMenu'
import { Search, Command as CmdIcon } from 'lucide-react'

export default function App() {
  const [mac, setMac] = useState(true)
  useEffect(() => { setMac(/Mac|iPhone|iPad/.test(navigator.platform)) }, [])
  const mod = mac ? '⌘' : 'Ctrl'

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24 }}>
      {/* soft radial backdrop */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(60% 50% at 50% 0%, hsl(240 6% 13%) 0%, transparent 70%)',
      }} />

      <main style={{ position: 'relative', textAlign: 'center', maxWidth: 560 }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 28,
          padding: '6px 12px', borderRadius: 999, border: '1px solid hsl(var(--border))',
          background: 'hsl(var(--panel))', fontSize: 13, color: 'hsl(var(--muted))',
        }}>
          <CmdIcon size={14} /> Design engineering exploration
        </div>

        <h1 style={{ fontSize: 38, lineHeight: 1.1, fontWeight: 600, letterSpacing: '-0.02em', margin: '0 0 14px' }}>
          A command bar, built from scratch.
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.6, color: 'hsl(var(--muted))', margin: '0 0 32px' }}>
          Keyboard first, fully navigable, with proper empty and loading states.
          The same bar runs my whole portfolio. Built by Chuck Odoemelam.
        </p>

        <button
          onClick={() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }))}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 12,
            padding: '12px 16px', borderRadius: 12,
            border: '1px solid hsl(var(--border))', background: 'hsl(var(--panel))',
            color: 'hsl(var(--text))', fontSize: 15, cursor: 'pointer', fontFamily: 'inherit',
            boxShadow: '0 1px 2px rgba(0,0,0,0.3)',
          }}
        >
          <Search size={17} style={{ color: 'hsl(var(--muted))' }} />
          <span style={{ color: 'hsl(var(--muted))' }}>Search or jump to…</span>
          <span style={{ display: 'flex', gap: 4, marginLeft: 24 }}>
            <kbd className="kbd">{mod}</kbd>
            <kbd className="kbd">K</kbd>
          </span>
        </button>

        <p style={{ marginTop: 44, fontSize: 13, color: 'hsl(var(--muted))' }}>
          React · TypeScript · cmdk · Tailwind · <a href="https://iamchuck.online" style={{ color: 'hsl(var(--text))', textDecoration: 'none', borderBottom: '1px solid hsl(var(--border))' }}>iamchuck.online</a>
        </p>
      </main>

      <CommandMenu />
    </div>
  )
}
