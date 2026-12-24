import { useEffect } from 'react'
import { profile, skills } from './content.js'
import { Circuit, Icon, GitHubIcon, LinkedInIcon } from './components/Art.jsx'
import Projects from './components/Projects.jsx'

const Socials = () => (
  <div className="socials">
    <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon /></a>
    <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
  </div>
)
const Download = ({ className = 'btn' }) => <a className={className} href={profile.resume} download>Download Resume</a>

export default function App() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.08 })
    document.querySelectorAll('.reveal').forEach((el) => { el.classList.add('wait'); io.observe(el) })
    return () => io.disconnect()
  }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <nav className="wrap" aria-label="Main">
          <a className="logo" href="#top">MS<span>_</span></a>
          <div>{['About', 'Projects', 'Skills', 'Education', 'Resume', 'Contact'].map((s) => <a key={s} href={`#${s.toLowerCase()}`}>{s}</a>)}</div>
        </nav>
      </header>
      <main id="main">
        <div id="top" className="hero">
          <Circuit />
          <div className="wrap hero-grid">
            <div>
              <p className="kicker">Manoj Sajjan · Electrical & Electronics Engineering Undergraduate</p>
              <h1>Engineering the Interface Between <em>Hardware and Intelligence.</em></h1>
              <p className="lead">I study EEE at BMS College of Engineering, Bengaluru (class of 2028), and work on embedded systems, motor control and robotics.</p>
              <p className="tagline">Bridging Hardware, Intelligence and Engineering.</p>
              <div className="actions"><a className="btn solid" href="#projects">Explore My Projects</a><Download /><Socials /></div>
            </div>
            <div className="photo"><img src="/img/manoj.webp" alt="Manoj Sajjan" width="900" height="900" fetchPriority="high" /></div>
          </div>
        </div>

        <section id="about" className="wrap about reveal">
          <div><p className="kicker">01 / About</p><h2>Circuits that do something useful</h2></div>
          <div>
            <p>I am an Electrical and Electronics Engineering undergraduate passionate about embedded hardware, electronics, control systems and robotics. I enjoy combining hardware and software to develop practical engineering solutions.</p>
            <ul className="tags">{['Embedded Systems', 'Hardware Development', 'Microcontrollers', 'Power Electronics', 'Motor Control', 'Robotics & Autonomous Systems', 'PCB Design', 'Cloud (secondary)'].map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </section>

        <Projects />

        <section id="skills" className="wrap">
          <p className="kicker">03 / Skills</p><h2>Technical toolkit</h2>
          <div className="skills">
            {skills.map(([title, icon, items]) => (
              <div key={title} className="card reveal"><Icon name={icon} /><h3>{title}</h3><ul className="tags">{items.map((t) => <li key={t}>{t}</li>)}</ul></div>
            ))}
          </div>
        </section>

        <section id="education" className="wrap two">
          <div className="reveal">
            <p className="kicker">04 / Education</p><h2>Education</h2>
            <h3>B.E. Electrical and Electronics Engineering</h3>
            <p>BMS College of Engineering, Bengaluru<br />2024–2028 · CGPA 8.0/10</p>
          </div>
          <div className="reveal">
            <p className="kicker">Also</p><h2>Credentials</h2>
            <h3>Certification</h3><p>AWS Solutions Architect Associate, GeeksforGeeks</p>
            <h3>Competitions</h3><p>Smart India Hackathon 2026<br />e-Yantra Robotics Competition 2026–27, Stage 1</p>
          </div>
        </section>

        <section id="resume" className="wrap two reveal">
          <div><p className="kicker">05 / Resume</p><h2>One page, the full picture</h2><p>Education, skills, projects and coursework.</p><Download className="btn solid" /></div>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="sheet"><img src="/img/resume.webp" alt="Preview of Manoj Sajjan's resume, opens the PDF" loading="lazy" /></a>
        </section>

        <section id="contact" className="wrap contact reveal">
          <p className="kicker">06 / Contact</p><h2>Let’s build something</h2>
          <p><a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <Socials />
        </section>
      </main>
      <footer>Designed with curiosity. Built with engineering.</footer>
    </>
  )
}
