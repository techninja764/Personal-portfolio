import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Sparkles, Send, ExternalLink } from 'lucide-react';
import './style.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const fallbackProjects = [
  { _id: 'p1', title: 'TaskFlow — Task Management', category: 'Productivity / Web App', description: 'A task management interface for organizing work, tracking progress, and managing day-to-day tasks.', tech: ['React', 'JavaScript', 'CSS'], link: 'https://github.com/techninja764/Personal-portfolio/tree/main/task-management-system', featured: true, status: 'Project' },
  { _id: 'p2', title: 'Folio — Blog Platform', category: 'Content / Web App', description: 'An editorial-style blog demo with post creation, category filtering, search, and local comments.', tech: ['HTML', 'CSS', 'JavaScript'], link: 'https://github.com/techninja764/Personal-portfolio/tree/main/blog-platform', featured: true, status: 'Front-end demo' },
  { _id: 'p3', title: 'VANTA — 3D E-Commerce', category: '3D / E-Commerce UI', description: 'A visually immersive 3D-inspired shopping experience with animated product presentation.', tech: ['HTML', 'CSS', 'JavaScript'], link: 'https://github.com/techninja764/Personal-portfolio/tree/main/e-commerce-3d', featured: true, status: 'UI project' },
  { _id: 'p4', title: 'Smart Waste Segregation', category: 'AI / Computer Vision', description: 'An AI project concept for detecting waste categories and supporting smarter segregation workflows.', tech: ['Python', 'YOLO', 'TensorFlow'], link: 'https://github.com/techninja764/Personal-portfolio', featured: false, status: 'Concept / learning' },
  { _id: 'p5', title: 'Weather Station Anomaly Detection', category: 'Machine Learning', description: 'A software-focused anomaly detection concept for unusual patterns in automatic weather station readings.', tech: ['Python', 'Pandas', 'Scikit-learn'], link: 'https://github.com/techninja764/Personal-portfolio', featured: false, status: 'Project concept' },
  { _id: 'p6', title: 'Tech Ninja Portfolio', category: 'Personal / Front End', description: 'A personal developer portfolio showcasing projects, skills, and contact information with interactive visual effects.', tech: ['React', 'Vite', 'CSS'], link: 'https://github.com/techninja764/Personal-portfolio', featured: true, status: 'Live portfolio' }
];
const skills = ['JavaScript', 'React', 'HTML & CSS', 'Node.js', 'Express', 'MongoDB', 'Python', 'Git & GitHub', 'REST APIs', 'Machine Learning'];

function App() {
  const [projects, setProjects] = useState(fallbackProjects);
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`${API}/projects`).then(r => r.ok ? r.json() : Promise.reject()).then(data => {
      if (Array.isArray(data) && data.length) setProjects(data);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const progress = document.getElementById('scroll-progress');
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    const move = (e) => {
      document.documentElement.style.setProperty('--pointer-x', e.clientX + 'px');
      document.documentElement.style.setProperty('--pointer-y', e.clientY + 'px');
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  const submitContact = async (e) => {
    e.preventDefault(); setLoading(true); setFormStatus('');
    try {
      const response = await fetch(`${API}/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not send message');
      setFormStatus('Thanks! Your message has been sent.'); setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setFormStatus('Backend is not connected yet. Please email me directly using the email link.');
    } finally { setLoading(false); }
  };

  const handleTilt = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    e.currentTarget.style.setProperty('--tilt-x', ((0.5 - y) * 12) + 'deg');
    e.currentTarget.style.setProperty('--tilt-y', ((x - 0.5) * 14) + 'deg');
    e.currentTarget.style.setProperty('--shine-x', (x * 100) + '%');
    e.currentTarget.style.setProperty('--shine-y', (y * 100) + '%');
  };
  const resetTilt = (e) => {
    e.currentTarget.style.setProperty('--tilt-x', '0deg');
    e.currentTarget.style.setProperty('--tilt-y', '0deg');
    e.currentTarget.style.setProperty('--shine-x', '50%');
    e.currentTarget.style.setProperty('--shine-y', '50%');
  };
  const closeMenu = () => setMenuOpen(false);
  return <>
    <div className="scroll-progress" id="scroll-progress" aria-hidden="true"/>
    <header className="nav-wrap"><nav className="nav container">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">TN</span><span>TECH NINJA<span className="dot">.</span></span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <a href="#about" onClick={closeMenu}>About</a><a href="#skills" onClick={closeMenu}>Skills</a><a href="#projects" onClick={closeMenu}>Projects</a><a href="#contact" onClick={closeMenu}>Contact</a>
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={16}/></a>
      </div>
    </nav></header>

    <main>
      <section className="hero container" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR OPPORTUNITIES</div>
          <h1>Anurag Yadav<br/><span className="gradient-text">Tech Ninja.</span></h1>
          <p className="hero-sub">I'm Anurag Yadav, also known as Tech Ninja. I build web experiences, explore AI/ML, and turn ideas into practical digital products.</p>
          <div className="hero-actions"><a className="button primary" href="#projects">Explore my work <ArrowUpRight size={18}/></a><a className="button secondary" href="#contact">Get in touch <Mail size={17}/></a></div>
          <div className="socials"><a href="https://github.com/techninja764" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href="#contact" aria-label="Contact"><Mail/></a><span className="social-caption">@techninja764 · Tech Ninja</span></div>
        </div>
        <div className="hero-art holo-hero" aria-label="Futuristic armored coder interacting with holographic screens">
          <div className="holo-stage">
            <div className="holo-panel holo-panel-left"><span className="holo-panel-title">SYSTEM / 01</span><div className="holo-chart"><i/><i/><i/><i/><i/><i/><i/></div><span className="holo-panel-line"/><span className="holo-panel-line short"/></div>
            <div className="holo-panel holo-panel-right"><span className="holo-panel-title">AI CORE</span><div className="holo-ring"><b/></div><span className="holo-panel-line"/><span className="holo-panel-line short"/></div>
            <svg className="coder-svg" viewBox="0 0 520 500" role="img" aria-label="A futuristic red and gold armored developer using air-screen interfaces">
              <defs>
                <linearGradient id="armor" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f3b76d"/><stop offset=".35" stopColor="#a64238"/><stop offset=".72" stopColor="#303747"/><stop offset="1" stopColor="#101522"/></linearGradient>
                <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f5f7ff"/><stop offset=".45" stopColor="#8293aa"/><stop offset="1" stopColor="#252d3c"/></linearGradient>
                <linearGradient id="visor"><stop stopColor="#b9fff9"/><stop offset=".55" stopColor="#46d9e8"/><stop offset="1" stopColor="#4384d9"/></linearGradient>
                <radialGradient id="core"><stop stopColor="#fff"/><stop offset=".3" stopColor="#66fff0"/><stop offset="1" stopColor="#3389d9" stopOpacity="0"/></radialGradient>
              </defs>
              <ellipse cx="260" cy="450" rx="150" ry="22" fill="#5be8e0" opacity=".14"/>
              <g className="coder-body">
                <path d="M210 220Q170 245 160 315L125 370Q119 390 139 396L164 386 209 330 244 282Z" fill="url(#armor)" stroke="#eeb66f" strokeWidth="3"/>
                <path d="M310 220Q350 230 370 280L408 325Q421 341 407 355L385 357 334 321 292 276Z" fill="url(#armor)" stroke="#eeb66f" strokeWidth="3"/>
                <path d="M216 280L205 390Q250 415 310 390L300 280Z" fill="#202838" stroke="#71839a" strokeWidth="3"/>
                <path d="M215 385L205 438Q205 454 225 455L252 451 263 405Z" fill="url(#steel)"/><path d="M267 405L290 451 326 456Q342 450 330 435L309 385Z" fill="url(#steel)"/>
                <path d="M198 437L251 437 264 456 204 463Q187 460 198 437Z M289 437L330 435 351 457 300 463 282 456Z" fill="#161c29" stroke="#e9b46d" strokeWidth="2"/>
                <path d="M205 238Q248 210 314 240L331 303Q286 335 192 302Z" fill="url(#armor)" stroke="#f1c17b" strokeWidth="3"/>
                <path d="M223 249L290 250 309 289 201 289Z" fill="#242c3b" stroke="#72839a" strokeWidth="2"/>
                <path d="M244 260L282 260 294 282 232 282Z" fill="url(#steel)"/>
                <circle cx="264" cy="294" r="35" fill="url(#core)"/><circle cx="264" cy="294" r="13" fill="#7dfff4" stroke="#e5ffff" strokeWidth="2"/>
                <path d="M211 249L187 286 206 304 230 270Z M301 250L329 284 310 305 284 271Z" fill="#b64e3c" stroke="#e6b66f" strokeWidth="2"/>
                <path d="M162 376L190 362 205 377 194 396 166 405Z M386 341L410 330 425 345 416 364 390 366Z" fill="url(#steel)" stroke="#e6b66f" strokeWidth="2"/>
                <path d="M222 205L222 231Q264 250 302 226L302 200Z" fill="#353b4b" stroke="#e6b66f" strokeWidth="2"/>
                <path d="M205 160Q205 112 260 105Q319 112 319 163L303 205Q260 230 220 202Z" fill="url(#armor)" stroke="#e7b66f" strokeWidth="3"/>
                <path d="M211 156Q260 139 313 156L305 179Q260 194 219 179Z" fill="url(#visor)" stroke="#c7ffff" strokeWidth="2"/><path d="M222 157L294 157" stroke="#eaffff" strokeWidth="3"/>
                <path d="M205 148L190 160 203 181 219 177Z M318 148L333 160 318 181 304 177Z" fill="url(#steel)" stroke="#e6b66f" strokeWidth="2"/>
                <path d="M232 109L260 94 288 109 280 121 241 121Z" fill="#b34c3a" stroke="#f1c17b" strokeWidth="2"/>
                <path d="M177 327Q155 342 141 371L159 384 190 353Z M353 288Q377 302 398 326L384 345 354 324Z" fill="url(#steel)" stroke="#e8b56c" strokeWidth="2"/>
                <path d="M144 370L124 385 137 405 164 393Z M398 324L420 335 411 357 385 346Z" fill="#222b3a" stroke="#e8b56c" strokeWidth="2"/>
                <circle cx="140" cy="395" r="8" fill="#8afff7" className="hand-energy"/><circle cx="412" cy="348" r="8" fill="#8afff7" className="hand-energy"/>
              </g>
              <g className="floating-code"><path d="M140 392Q168 370 193 340M412 348Q386 321 360 294" fill="none" stroke="#62e8e2" strokeWidth="2" strokeDasharray="4 8" opacity=".7"/><circle cx="193" cy="340" r="5" fill="#b8fff8"/><circle cx="360" cy="294" r="5" fill="#b8fff8"/></g>
            </svg>
            <div className="holo-floor"/><div className="holo-caption"><span className="status-dot"/> TECH NINJA / BUILD MODE</div>
          </div>
        </div><a className="scroll-hint" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
      </section>

      <section className="section container" id="about"><div className="section-label">01 / ABOUT</div><div className="about-grid"><h2>Curious by nature.<br/><span className="muted">Developer by choice.</span></h2><div className="about-text"><p>I’m Anurag Yadav, known online as Tech Ninja. I’m a developer and technology enthusiast who enjoys problem-solving and creating useful digital experiences.</p><p>I’m currently building my skills in full-stack development and AI/ML through hands-on projects, with a focus on clean interfaces and practical solutions.</p><a className="text-link" href="#contact">More about me <ArrowUpRight size={16}/></a></div></div></section>

      <section className="section skills-section" id="skills"><div className="container"><div className="section-label">02 / TOOLKIT</div><div className="section-heading"><h2>Skills & technologies</h2><p>The tools I use to turn ideas into reality.</p></div><div className="skill-list">{skills.map((skill, i) => <span className="skill-pill" key={skill}><span>{String(i + 1).padStart(2, '0')}</span>{skill}</span>)}</div></div></section>

      <section className="section container" id="projects"><div className="section-label">03 / SELECTED WORK</div><div className="section-heading projects-heading"><div><h2>Projects that speak.</h2><p>A selection of things I've explored and built.</p></div><span className="project-count">{String(projects.length).padStart(2, '0')} PROJECTS</span></div><div className="project-grid">{projects.map((project, i) => <article className="project-card tilt-card" key={project._id || project.title} onMouseMove={handleTilt} onMouseLeave={resetTilt} style={{ animationDelay: (i * 90) + "ms" }}><div className={`project-visual visual-${i % 3}`}><span className="project-number">0{i + 1}</span><div className="visual-symbol">{i % 3 === 0 ? <Code2/> : i % 3 === 1 ? <Sparkles/> : <ArrowUpRight/>}</div><span className="visual-caption">{project.status || project.category || 'Development'}</span></div><div className="project-content"><div className="project-title-row"><h3>{project.title}</h3><a href={project.link || 'https://github.com/techninja764'} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}><ExternalLink size={18}/></a></div><p>{project.description}</p><div className="tech-tags">{(project.tech || []).map(t => <span key={t}>{t}</span>)}</div></div></article>)}</div></section>

      <section className="contact-section" id="contact"><div className="container contact-grid"><div><div className="section-label">04 / CONTACT</div><h2>Have an idea?<br/><span className="gradient-text">Let's make it real.</span></h2><p>Have a project in mind, an opportunity, or just want to say hello? My inbox is always open.</p><a className="email-link" href="https://github.com/techninja764" target="_blank" rel="noreferrer">GitHub · @techninja764 <ArrowUpRight size={18}/></a></div><form className="contact-form" onSubmit={submitContact}><label>Your name<input required minLength="2" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="What's your name?"/></label><label>Email address<input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="you@example.com"/></label><label>Your message<textarea required minLength="10" rows="4" value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Tell me a little about it..."/></label><button className="button primary submit-btn" disabled={loading}>{loading ? 'Sending...' : 'Send message'} <Send size={16}/></button>{formStatus && <p className="form-status" role="status">{formStatus}</p>}</form></div></section>
    </main>
    <footer className="footer container"><a className="brand" href="#home"><span className="brand-mark">TN</span><span>TECH NINJA<span className="dot">.</span></span></a><span>Anurag Yadav · aka Tech Ninja</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
