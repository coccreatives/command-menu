import { useEffect, useState, useCallback } from 'react'
import { Command } from 'cmdk'
import {
  Briefcase, User, FlaskConical, Mail, Linkedin, Github, Moon, Sun,
  ArrowUpRight, Sparkles, Copy, Check, CornerDownLeft,
} from 'lucide-react'

type Project = { name: string; label: string; url: string }

const PROJECTS: Project[] = [
  { name: 'Rego Studio', label: 'Ecommerce, live in 2 days, PageSpeed 97', url: 'https://iamchuck.online/works/rego-studio' },
  { name: 'DNC London', label: 'Store, Try the Look, 19 section admin', url: 'https://iamchuck.online/works/dnc-london' },
  { name: 'Rolekick', label: 'AI HR platform, end to end UX', url: 'https://iamchuck.online/works/rolekick' },
  { name: 'IAMCHUCK Office', label: 'Internal CRM and automation', url: 'https://iamchuck.online/works/iamchuck-office' },
  { name: 'BirthdayNaija', label: 'Brand and subscription platform', url: 'https://iamchuck.online/works/birthday-naija' },
]

const ASK: { q: string; a: string }[] = [
  { q: 'What does Chuck do?', a: 'I am a design engineer. I design products in Figma and build them in production code, so there is no handoff between the mockup and what ships.' },
  { q: 'What has he shipped recently?', a: 'A bilingual store live in two days at a mobile PageSpeed of 97, a streetwear store with a shoppable runway feature, and custom admin systems non technical owners run themselves.' },
  { q: 'How does he use AI?', a: 'As an implementation partner under my direction. I specify, review and approve every piece before it ships. The decisions stay mine.' },
]

const EMAIL = 'work@iamchuck.online'

export function CommandMenu() {
  const [open, setOpen] = useState(false)
  const [page, setPage] = useState<'root' | 'ask'>('root')
  const [search, setSearch] = useState('')
  const [copied, setCopied] = useState(false)
  const [dark, setDark] = useState(true)
  const [answer, setAnswer] = useState<string | null>(null)

  const goToPage = useCallback((p: 'root' | 'ask') => {
    setPage(p)
    setAnswer(null)
    setSearch('') // clear the query so the new page shows all its items
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  // reset sub-state whenever the dialog closes
  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => { setPage('root'); setAnswer(null); setSearch('') }, 150)
      return () => clearTimeout(t)
    }
  }, [open])

  const go = useCallback((url: string) => {
    window.open(url, '_blank', 'noopener')
    setOpen(false)
  }, [])

  const copyEmail = useCallback(() => {
    navigator.clipboard?.writeText(EMAIL)
    setCopied(true)
    setTimeout(() => setCopied(false), 1400)
  }, [])

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command menu"
      shouldFilter={!answer}
      onKeyDown={(e) => {
        // Backspace on empty query in a sub-page returns to root
        if (e.key === 'Backspace' && page === 'ask' && !search) {
          e.preventDefault()
          goToPage('root')
        }
      }}
    >
      <SearchIcon />
      <Command.Input
        value={search}
        onValueChange={setSearch}
        placeholder={page === 'ask' ? 'Ask about my work...' : 'Type a command or search...'}
        autoFocus
      />

      <Command.List>
        <Command.Empty>No results. Try “work”, “email”, or “ask”.</Command.Empty>

        {page === 'root' && (
          <>
            <Command.Group heading="Work">
              {PROJECTS.map((p) => (
                <Command.Item key={p.name} value={`${p.name} ${p.label}`} onSelect={() => go(p.url)}>
                  <Briefcase />
                  <span>{p.name}</span>
                  <span className="meta">{p.label}</span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Chuck">
              <Command.Item value="ask chuck ai question" onSelect={() => goToPage('ask')}>
                <Sparkles />
                <span>Ask about my work</span>
                <span className="meta"><ArrowUpRight size={14} /></span>
              </Command.Item>
              <Command.Item value="about" onSelect={() => go('https://iamchuck.online/about')}>
                <User /><span>About me</span>
              </Command.Item>
              <Command.Item value="explorations lab" onSelect={() => go('https://iamchuck.online/explorations')}>
                <FlaskConical /><span>Explorations</span>
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Contact">
              <Command.Item value="copy email address" onSelect={copyEmail}>
                {copied ? <Check /> : <Copy />}
                <span>{copied ? 'Copied' : 'Copy email'}</span>
                <span className="meta">{EMAIL}</span>
              </Command.Item>
              <Command.Item value="linkedin" onSelect={() => go('https://www.linkedin.com/in/bright-odoemelam')}>
                <Linkedin /><span>LinkedIn</span>
              </Command.Item>
              <Command.Item value="github" onSelect={() => go('https://github.com/coccreatives')}>
                <Github /><span>GitHub</span>
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Appearance">
              <Command.Item value="toggle theme dark light mode" onSelect={() => setDark((d) => !d)}>
                {dark ? <Sun /> : <Moon />}
                <span>{dark ? 'Switch to light' : 'Switch to dark'}</span>
              </Command.Item>
            </Command.Group>
          </>
        )}

        {page === 'ask' && !answer && (
          <Command.Group heading="Ask about my work">
            {ASK.map((item) => (
              <Command.Item key={item.q} value={item.q} onSelect={() => setAnswer(item.a)}>
                <Sparkles /><span>{item.q}</span>
              </Command.Item>
            ))}
          </Command.Group>
        )}

        {page === 'ask' && answer && (
          <div style={{ padding: '18px 14px', fontSize: 14, lineHeight: 1.55, color: 'hsl(var(--text))' }}>
            {answer}
            <div style={{ marginTop: 14 }}>
              <button
                onClick={() => setAnswer(null)}
                style={{ fontSize: 12, color: 'hsl(var(--muted))', background: 'transparent', border: '1px solid hsl(var(--border))', padding: '6px 10px', borderRadius: 8, cursor: 'pointer' }}
              >
                Ask another
              </button>
            </div>
          </div>
        )}
      </Command.List>

      <Footer page={page} />
    </Command.Dialog>
  )
}

function Footer({ page }: { page: string }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '10px 14px', borderTop: '1px solid hsl(var(--border))',
      fontSize: 12, color: 'hsl(var(--muted))',
    }}>
      <span style={{ fontWeight: 600, color: 'hsl(var(--text))' }}>⌘</span>
      <span>Chuck Odoemelam</span>
      <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
        <span className="kbd"><CornerDownLeft size={11} style={{ verticalAlign: '-1px' }} /></span>
        <span>{page === 'ask' ? 'select' : 'open'}</span>
        <span className="kbd">esc</span>
        <span>close</span>
      </span>
    </div>
  )
}

function SearchIcon() {
  return (
    <svg aria-hidden style={{ position: 'absolute', left: 18, top: 19, width: 18, height: 18, color: 'hsl(var(--muted))', pointerEvents: 'none' }}
      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />
    </svg>
  )
}
