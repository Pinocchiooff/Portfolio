import { useEffect, useState } from 'react'
import Hero from './Hero'
import { CATS, Lang, LINKS, Project, PROJECTS, TABS, UI } from './data/portfolioData'

export const url = (path: string) => import.meta.env.BASE_URL + path

function Img({ src, label, className = '' }: { src: string; label: string; className?: string }) {
  const [bad, setBad] = useState(!src)
  if (!bad) return <img src={url(src)} alt={label} onError={() => setBad(true)} className={'object-cover ' + className} />
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label={label} className={className} fill="none" stroke="#38BDF8" strokeOpacity=".5">
      <path d="M0 90H320M160 0V180" strokeOpacity=".15" />
      <circle cx="160" cy="90" r="45" /><path d="M95 90h40m50 0h40M160 45v25m0 40v25" />
      <text x="12" y="168" fill="#94A3B8" stroke="none" fontSize="10" fontFamily="monospace">{src || 'GameEngine ↔ UserInterface · Room · Item'}</text>
    </svg>
  )
}

function Modal({ p, lang, onClose }: { p: Project; lang: Lang; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])
  const blocks: [string, string[]][] = [[UI.b1[lang], [p.context]], [UI.b2[lang], p.role], [UI.b3[lang], p.tech], [UI.b4[lang], p.results]]
  return (
    <div className="fixed inset-0 z-50 bg-black/80 overflow-y-auto p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={p.title[lang]} className="card max-w-3xl mx-auto my-8 p-6" onClick={e => e.stopPropagation()}>
        <button autoFocus className="btn float-right" onClick={onClose}>{UI.close[lang]}</button>
        <p className="mono muted">{CATS[p.cat][lang]}, {p.year}</p>
        <h3 className="text-2xl font-semibold my-3 clear-both">{p.title[lang]}</h3>
        {blocks.map(([h, list]) => (
          <section key={h} className="mt-6">
            <h4 className="font-semibold mb-2" style={{ color: '#38BDF8' }}>{h}</h4>
            {list.map(x => <p key={x} className="muted mb-2">{x}</p>)}
          </section>
        ))}
        <Img src={p.image} label={p.title[lang]} className="w-full aspect-video card mt-4" />
        <p className="mono muted mt-2">{UI.media[lang]}</p>
        {p.pdf && <a className="btn mt-3" href={url(p.pdf)} target="_blank">PDF</a>}
      </div>
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>('fr')
  const [tab, setTab] = useState(0)
  const [cat, setCat] = useState('all')
  const [open, setOpen] = useState<Project | null>(null)
  const [copied, setCopied] = useState(false)
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  const current = TABS[tab]
  const copy = () => navigator.clipboard.writeText(LINKS.school).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000) })

  return (
    <>
      <nav className="fixed top-0 inset-x-0 z-40 flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-sm" style={{ background: 'rgba(8,12,20,.72)', backdropFilter: 'blur(12px)' }}>
        <strong>{UI.name[lang]}</strong>
        <div className="flex gap-4 muted order-last w-full justify-center md:order-none md:w-auto">
          <a href="#accueil">{UI.home[lang]}</a><a href="#parcours">{UI.path[lang]}</a><a href="#projets">{UI.projects[lang]}</a><a href="#contact">{UI.contact[lang]}</a>
        </div>
        <div className="flex gap-2">
          <button className="btn mono" onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}>{lang === 'fr' ? 'FR / en' : 'fr / EN'}</button>
          <a className="btn" href={url(LINKS.cv)} target="_blank">{UI.cv[lang]}</a>
        </div>
      </nav>
      <Hero lang={lang} />
      <main>
        <section id="parcours" className="wrap">
          <h2 className="text-3xl font-semibold mb-6">{UI.marks[lang]}</h2>
          <div className="flex flex-wrap gap-2 mb-8">
            {TABS.map((x, i) => <button key={i} className={'btn ' + (i === tab ? 'primary' : '')} onClick={() => setTab(i)}>{x.label[lang]}</button>)}
          </div>
          <div className={current.columns ? 'grid md:grid-cols-3 gap-6' : ''}>
            {current.items.map(([h, text]) => current.columns ? (
              <div key={h}><h3 className="font-semibold mb-3">{h}</h3><div className="flex flex-wrap gap-2">{text.split('|').map(s => <span key={s} className="mono tag">{s}</span>)}</div></div>
            ) : (
              <div key={h} className="grid md:grid-cols-[14rem_1fr] gap-2 py-4 border-t border-white/10"><span className="mono" style={{ color: '#F59E0B' }}>{h}</span><p className="muted">{text}</p></div>
            ))}
          </div>
        </section>

        <section id="projets" className="wrap">
          <h2 className="text-3xl font-semibold mb-6">{UI.projects[lang]}</h2>
          <div className="flex flex-wrap gap-2 mb-8">
            {[['all', UI.all] as const, ...Object.entries(CATS)].map(([k, v]) => <button key={k} className={'btn ' + (k === cat ? 'primary' : '')} onClick={() => setCat(k)}>{v[lang]}</button>)}
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {PROJECTS.filter(p => cat === 'all' || p.cat === cat).map(p => (
              <article key={p.id} className={'card overflow-hidden ' + (p.featured ? 'md:col-span-2' : '')}>
                <Img src={p.image} label={p.title[lang]} className="w-full aspect-video" />
                <div className="p-6">
                  <p className="mono muted">{CATS[p.cat][lang]}, {p.year}</p>
                  <h3 className="text-xl font-semibold my-2">{p.title[lang]}</h3>
                  <p className="muted">{p.summary[lang]}</p>
                  <div className="flex flex-wrap gap-2 my-4">{p.tags.map(s => <span key={s} className="mono tag">{s}</span>)}</div>
                  <button className="btn" onClick={() => setOpen(p)}>{UI.explore[lang]}</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <footer id="contact" className="wrap border-t border-white/10">
          <h2 className="text-3xl font-semibold mb-3">{UI.contact[lang]}</h2>
          <p className="muted mb-6">{UI.avail[lang]}</p>
          <div className="grid md:grid-cols-[1fr_auto] gap-8">
            <div>
              <p className="mono muted">{UI.school[lang]}</p>
              <a href={'mailto:' + LINKS.school} className="text-lg break-all">{LINKS.school}</a>
              <div className="my-3"><button className="btn primary" onClick={copy} aria-live="polite">{copied ? UI.copied[lang] : UI.copy[lang]}</button></div>
              <p className="mono muted">{UI.perso[lang]}</p>
              <a href={'mailto:' + LINKS.personal}>{LINKS.personal}</a>
              <div className="flex flex-wrap gap-2 mt-6">
                <a className="btn" href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a className="btn" href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
                <a className="btn primary" href={url(LINKS.cv)} download>{UI.dl[lang]}</a>
              </div>
            </div>
            <Img src={LINKS.qr} label="QR code LinkedIn" className="w-40 h-40" />
          </div>
          <Img src={LINKS.logo} label="ESIEE Paris" className="h-10 w-28 mt-10 opacity-70" />
        </footer>
      </main>
      {open && <Modal p={open} lang={lang} onClose={() => setOpen(null)} />}
    </>
  )
}
