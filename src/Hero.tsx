import { useEffect, useRef, useState } from 'react'
import { Lang, LINKS, STORY, UI } from './data/portfolioData'
import { url } from './App'

const LIGHT = '(max-width: 899px), (prefers-reduced-motion: reduce)'

export default function Hero({ lang }: { lang: Lang }) {
  const [light, setLight] = useState(() => matchMedia(LIGHT).matches)
  const [src, setSrc] = useState('')
  const [missing, setMissing] = useState(false)
  const [p, setP] = useState(0)
  const section = useRef<HTMLElement>(null)
  const video = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const m = matchMedia(LIGHT), f = () => setLight(m.matches)
    m.addEventListener('change', f)
    return () => m.removeEventListener('change', f)
  }, [])

  useEffect(() => {
    if (light) return
    let obj = '', dead = false
    fetch(url(LINKS.video)).then(r => {
      if (!r.ok || r.headers.get('content-type')?.includes('html')) throw new Error()
      return r.blob()
    }).then(b => { if (!dead) setSrc((obj = URL.createObjectURL(b))) }).catch(() => !dead && setMissing(true))
    return () => { dead = true; if (obj) URL.revokeObjectURL(obj) }
  }, [light])

  useEffect(() => {
    if (light) return
    let id = 0, time = 0
    const tick = () => {
      const el = section.current, v = video.current
      if (el) {
        const prog = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / (el.offsetHeight - innerHeight)))
        setP(Math.round(prog * 200) / 200)
        time += (Math.min(prog / 0.85, 1) * 7.5 - time) * 0.12
        if (v && v.readyState >= 1 && !v.seeking && Math.abs(v.currentTime - time) > 0.02) v.currentTime = time
      }
      id = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(id)
  }, [light])

  const enter = () => {
    const el = section.current!
    scrollTo({ top: el.offsetTop + (el.offsetHeight - innerHeight) * 0.93, behavior: 'smooth' })
  }

  const intro = (
    <div className="glass max-w-lg">
      <p className="mono" style={{ color: '#F59E0B' }}>{UI.kicker[lang]}</p>
      <h1 className="text-4xl md:text-5xl font-semibold my-2">{UI.name[lang]}</h1>
      <p className="muted">{UI.sub[lang]}</p>
      <p className="mono tag my-4">{UI.badge[lang]}</p>
      <div className="flex flex-wrap gap-2">
        {!light && <button className="btn primary" onClick={enter}>{UI.enter[lang]}</button>}
        <a className="btn" href="#projets">{UI.see[lang]}</a>
        <a className="btn" href={url(LINKS.cv)} target="_blank">{UI.cv[lang]}</a>
      </div>
    </div>
  )
  const story = (
    <>
      <h2 className="text-2xl font-semibold mb-4">{UI.storyA[lang]} <em>{UI.storyB[lang]}</em></h2>
      {STORY.map(s => <p key={s.fr} className="mb-3 text-sm">{s[lang]}</p>)}
    </>
  )

  if (light) return (
    <section id="accueil">
      <div className="relative min-h-screen flex items-end p-4">
        <video className="absolute inset-0 w-full h-full object-cover" src={url(LINKS.video) + '#t=0.1'} muted playsInline preload="metadata" />
        <div className="relative">{intro}</div>
      </div>
      <div className="wrap max-w-2xl">{story}</div>
    </section>
  )

  const a = Math.max(0, 1 - p / 0.15), b = Math.min(1, Math.max(0, (p - 0.8) / 0.08))
  return (
    <section id="accueil" ref={section} style={{ height: '320vh' }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {src && <video ref={video} src={src} muted playsInline preload="auto" className="absolute inset-0 w-full h-full object-cover" />}
        {missing && <p className="mono muted absolute top-20 left-6">{UI.noVideo[lang]}</p>}
        <div className="absolute right-8 bottom-16" style={{ opacity: a, visibility: a ? 'visible' : 'hidden' }}>{intro}</div>
        <p className="mono absolute bottom-5 left-1/2 -translate-x-1/2" style={{ opacity: a }}>{UI.scroll[lang]}</p>
        <div className="glass absolute right-6 top-20 bottom-6 w-[420px] overflow-y-auto" style={{ opacity: b, visibility: b ? 'visible' : 'hidden' }}>{story}</div>
        <div className="absolute inset-x-0 bottom-0 h-24 pointer-events-none" style={{ background: 'linear-gradient(transparent,#070A10)', opacity: p > 0.94 ? 1 : 0 }} />
      </div>
    </section>
  )
}
