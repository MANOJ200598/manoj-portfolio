import { useRef, useState } from 'react'
import { hardware, others } from '../content.js'
import { Diagram } from './Art.jsx'

function Gallery({ images }) {
  const [i, setI] = useState(0)
  const dialog = useRef(null)
  const [src, alt] = images[i]
  return (
    <div className="gallery">
      <button className="main-shot" onClick={() => dialog.current.showModal()} aria-label={`Enlarge: ${alt}`}>
        <img src={`/img/${src}.webp`} alt={alt} loading="lazy" />
      </button>
      <p className="caption">{alt}</p>
      <div className="thumbs">
        {images.map(([s, a], n) => (
          <button key={s} onClick={() => setI(n)} aria-label={a} aria-pressed={n === i}><img src={`/img/${s}.webp`} alt="" loading="lazy" /></button>
        ))}
      </div>
      <dialog ref={dialog} onClick={() => dialog.current.close()}>
        <img src={`/img/${src}.webp`} alt={alt} loading="lazy" />
        <button autoFocus>Close</button>
      </dialog>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="wrap">
      <p className="kicker">02 / Projects</p>
      <h2>Hardware first</h2>
      <div className="project-layout">
        <div className="hw">
          {hardware.map((p) => (
            <article key={p.title} className="card reveal">
              {p.images ? <Gallery images={p.images} /> : <Diagram kind={p.visual} />}
              <div>
                <p className="status">{p.status}</p>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                {p.links.map(([label, href]) => <a key={href} className="more" href={href} target="_blank" rel="noreferrer">{label} ↗</a>)}
              </div>
            </article>
          ))}
        </div>
        <aside aria-label="Cloud and software work">
          <h3>Cloud & software</h3>
          {others.map((o) => (
            <div key={o.title} className="mini">
              <h4>{o.href ? <a href={o.href} target="_blank" rel="noreferrer">{o.title} ↗</a> : o.title}</h4>
              <p>{o.text}</p>
            </div>
          ))}
          <a href="/img/aws.webp" target="_blank" rel="noreferrer"><img src="/img/aws.webp" alt="AWS scalable web application architecture diagram" loading="lazy" /></a>
        </aside>
      </div>
    </section>
  )
}
