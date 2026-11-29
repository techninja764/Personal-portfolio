import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Sparkles, Send, ExternalLink } from 'lucide-react';
import './style.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const fallbackProjects = [
  { _id: 'p1', title: 'Smart Waste Segregation', category: 'AI / Computer Vision', description: 'An intelligent waste detection concept that identifies waste categories and supports smarter segregation workflows.', tech: ['Python', 'YOLO', 'TensorFlow'], link: 'https://github.com/', featured: true },
  { _id: 'p2', title: 'Weather Station Anomaly Detection', category: 'Machine Learning', description: 'A software-focused system that detects unusual patterns in automatic weather station readings.', tech: ['Python', 'Pandas', 'Scikit-learn'], link: 'https://github.com/', featured: true },
  { _id: 'p3', title: 'Developer Portfolio', category: 'Full Stack', description: 'A responsive portfolio with a REST API, MongoDB-backed project data, and a contact form.', tech: ['React', 'Express', 'MongoDB'], link: 'https://github.com/', featured: true }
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

  const closeMenu = () => setMenuOpen(false);
  return <>
    <header className="nav-wrap"><nav className="nav container">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">A.</span><span>PORTFOLIO<span className="dot">.</span></span></a>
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
          <h1>Building digital<br/>experiences that <span className="gradient-text">matter.</span></h1>
          <p className="hero-sub">I'm a developer who enjoys turning ideas into useful, thoughtful products—from clean interfaces to intelligent applications.</p>
          <div className="hero-actions"><a className="button primary" href="#projects">Explore my work <ArrowUpRight size={18}/></a><a className="button secondary" href="#contact">Get in touch <Mail size={17}/></a></div>
          <div className="socials"><a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href="mailto:your.email@example.com" aria-label="Email"><Mail/></a><span className="social-caption">Find me around the web</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract developer illustration"><div className="orb orb-one"/><div className="orb orb-two"/><div className="code-card"><div className="code-top"><span/><span/><span/><b>developer.js</b></div><div className="code-lines"><p><i>01</i> <span className="pink">const</span> <span className="blue">developer</span> = {'{'}</p><p><i>02</i> &nbsp; creativity: <span className="green">true</span>,</p><p><i>03</i> &nbsp; coffee: <span className="orange">"daily"</span>,</p><p><i>04</i> &nbsp; build: <span className="orange">"something great"</span></p><p><i>05</i> {'}'}</p><p><i>06</i></p><p><i>07</i> <span className="pink">function</span> <span className="blue">create</span>() {'{'}</p><p><i>08</i> &nbsp; <span className="pink">return</span> <span className="green">"Let's build!"</span>;</p><p><i>09</i> {'}'}</p></div><div className="card-foot"><span><span className="status-dot"/> building the future</span><Code2 size={16}/></div></div><div className="float-tag tag-top"><Sparkles size={15}/> Creative thinking</div><div className="float-tag tag-bottom">⌘ &nbsp; Clean code</div></div>
        <a className="scroll-hint" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
      </section>

      <section className="section container" id="about"><div className="section-label">01 / ABOUT</div><div className="about-grid"><h2>Curious by nature.<br/><span className="muted">Developer by choice.</span></h2><div className="about-text"><p>I'm passionate about technology, problem-solving, and creating applications that make everyday tasks easier. I enjoy learning new tools and bringing ideas to life through code.</p><p>Currently exploring full-stack development, AI/ML, and building projects that combine practical utility with a great user experience.</p><a className="text-link" href="#contact">More about me <ArrowUpRight size={16}/></a></div></div></section>

      <section className="section skills-section" id="skills"><div className="container"><div className="section-label">02 / TOOLKIT</div><div className="section-heading"><h2>Skills & technologies</h2><p>The tools I use to turn ideas into reality.</p></div><div className="skill-list">{skills.map((skill, i) => <span className="skill-pill" key={skill}><span>{String(i + 1).padStart(2, '0')}</span>{skill}</span>)}</div></div></section>

      <section className="section container" id="projects"><div className="section-label">03 / SELECTED WORK</div><div className="section-heading projects-heading"><div><h2>Projects that speak.</h2><p>A selection of things I've explored and built.</p></div><span className="project-count">{String(projects.length).padStart(2, '0')} PROJECTS</span></div><div className="project-grid">{projects.map((project, i) => <article className="project-card" key={project._id || project.title}><div className={`project-visual visual-${i % 3}`}><span className="project-number">0{i + 1}</span><div className="visual-symbol">{i % 3 === 0 ? <Code2/> : i % 3 === 1 ? <Sparkles/> : <ArrowUpRight/>}</div><span className="visual-caption">{project.category || 'Development'}</span></div><div className="project-content"><div className="project-title-row"><h3>{project.title}</h3><a href={project.link || 'https://github.com/'} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}><ExternalLink size={18}/></a></div><p>{project.description}</p><div className="tech-tags">{(project.tech || []).map(t => <span key={t}>{t}</span>)}</div></div></article>)}</div></section>

      <section className="contact-section" id="contact"><div className="container contact-grid"><div><div className="section-label">04 / CONTACT</div><h2>Have an idea?<br/><span className="gradient-text">Let's make it real.</span></h2><p>Have a project in mind, an opportunity, or just want to say hello? My inbox is always open.</p><a className="email-link" href="mailto:your.email@example.com">your.email@example.com <ArrowUpRight size={18}/></a></div><form className="contact-form" onSubmit={submitContact}><label>Your name<input required minLength="2" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="What's your name?"/></label><label>Email address<input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="you@example.com"/></label><label>Your message<textarea required minLength="10" rows="4" value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Tell me a little about it..."/></label><button className="button primary submit-btn" disabled={loading}>{loading ? 'Sending...' : 'Send message'} <Send size={16}/></button>{formStatus && <p className="form-status" role="status">{formStatus}</p>}</form></div></section>
    </main>
    <footer className="footer container"><a className="brand" href="#home"><span className="brand-mark">A.</span><span>PORTFOLIO<span className="dot">.</span></span></a><span>Designed & built with curiosity.</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
