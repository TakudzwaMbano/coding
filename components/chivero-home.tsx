'use client'

import { ArrowDownRight, ArrowRight, ArrowUpRight, Braces, Code2, Command, Cpu, Database, GitBranch, Layers3, Menu, Terminal, X } from 'lucide-react'
import { useState } from 'react'

const categories = [
  { n: '01', title: 'PROGRAMMING', detail: 'Python, JavaScript, C++, Java, Go and more.', icon: Braces, mark: '{ }' },
  { n: '02', title: 'WEB DEVELOPMENT', detail: 'HTML, CSS, React, Next.js, Node.js and full-stack.', icon: Code2, mark: ':// ' },
  { n: '03', title: 'SOFTWARE ENGINEERING', detail: 'Architecture, APIs, databases, Git, testing and systems.', icon: GitBranch, mark: 'git' },
  { n: '04', title: 'ARTIFICIAL INTELLIGENCE', detail: 'Machine learning, LLMs, AI agents and automation.', icon: Cpu, mark: '01' },
  { n: '05', title: 'MOBILE DEVELOPMENT', detail: 'Android, iOS, Flutter and React Native.', icon: Command, mark: '[ ]' },
  { n: '06', title: 'CYBERSECURITY', detail: 'Network security, ethical hacking, Linux and defense.', icon: Terminal, mark: '>_' },
  { n: '07', title: 'DATA & CLOUD', detail: 'Data science, SQL, AWS, cloud computing and DevOps.', icon: Database, mark: 'db' },
  { n: '08', title: 'GAME DEVELOPMENT', detail: 'Game programming, engines, graphics and interactive systems.', icon: Layers3, mark: '△' },
]

const paths = [
  { title: 'Frontend Developer', level: 'FOUNDATION → ADVANCED', description: 'Shape the interfaces people use every day.', stack: 'HTML · CSS · TYPESCRIPT · REACT', id: 'PATH / 001' },
  { title: 'Backend Developer', level: 'FOUNDATION → ADVANCED', description: 'Build the systems, APIs, and data behind products.', stack: 'NODE.JS · SQL · APIs · CLOUD', id: 'PATH / 002' },
  { title: 'Full-Stack Engineer', level: 'FOUNDATION → ADVANCED', description: 'Connect polished experiences to powerful systems.', stack: 'REACT · NODE · DATABASES · DEPLOY', id: 'PATH / 003' },
  { title: 'AI Engineer', level: 'INTERMEDIATE → ADVANCED', description: 'Turn machine intelligence into useful tools.', stack: 'PYTHON · ML · LLMs · AGENTS', id: 'PATH / 004' },
  { title: 'Software Engineer', level: 'FOUNDATION → ADVANCED', description: 'Think in systems. Build software that lasts.', stack: 'CS · ARCHITECTURE · TESTING · GIT', id: 'PATH / 005' },
  { title: 'Data Scientist', level: 'FOUNDATION → ADVANCED', description: 'Find signal in data and make it actionable.', stack: 'PYTHON · SQL · STATISTICS · ML', id: 'PATH / 006' },
]

const reasons = [
  ['01', 'LEARN BY BUILDING', 'Move beyond theory. Understand concepts by creating real-world projects.'],
  ['02', 'TECH WITHOUT LIMITS', 'Explore programming, software development, AI, and emerging technologies in one place.'],
  ['03', 'FROM ZERO TO ENGINEER', 'Follow structured learning experiences designed to take you from beginner to confident developer.'],
  ['04', 'ALWAYS EVOLVING', 'Technology changes. Your learning platform should evolve with it.'],
]

function Brand() {
  return <a href="#home" className="brand" aria-label="Chivero home"><span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span><span>CHIVERO</span></a>
}

function Workstation() {
  return (
    <div className="workstation" aria-label="Illustration of a developer workstation">
      <div className="workstation-top"><span className="mono">CHIVERO / LEARNING ENVIRONMENT</span><span className="status"><b /> SYSTEM ONLINE</span></div>
      <div className="editor">
        <div className="editor-bar"><div className="window-dots"><i /><i /><i /></div><span className="mono">build-the-future.tsx</span><span className="mono editor-branch">main <GitBranch size={12} /></span></div>
        <div className="editor-body">
          <div className="code-lines" aria-hidden="true">
            <div><em>01</em><span><b>const</b> <strong>future</strong> = <i>&quot;open&quot;</i></span></div>
            <div><em>02</em><span /></div>
            <div><em>03</em><span><b>function</b> <strong>build</strong>(<i>ideas</i>) {'{'}</span></div>
            <div><em>04</em><span className="indent"><b>return</b> <u>ideas</u>.map((idea) =&gt; {'{'}</span></div>
            <div><em>05</em><span className="indent-2"><strong>learn</strong>(idea)</span></div>
            <div><em>06</em><span className="indent-2"><strong>make</strong>(idea, <i>&quot;real&quot;</i>)</span></div>
            <div><em>07</em><span className="indent">{'}'})</span></div>
            <div><em>08</em><span>{'}'}</span></div>
            <div><em>09</em><span /></div>
            <div><em>10</em><span><b>await</b> build(<u>yourNextThing</u>)<i className="cursor" /></span></div>
          </div>
          <div className="ai-panel"><div className="ai-panel-head"><span className="cyan-text">●</span><span className="mono">ASSIST / READY</span><ArrowUpRight size={14} /></div><div className="ai-orbit"><span className="orbit-core">AI</span><span className="orbit-line orbit-one"/><span className="orbit-line orbit-two"/><span className="orbit-node node-one"/><span className="orbit-node node-two"/></div><p className="mono">IDEA → PROTOTYPE → PRODUCT</p></div>
        </div>
        <div className="terminal-panel"><div className="terminal-head"><Terminal size={13} /><span className="mono">TERMINAL</span><span className="terminal-live mono">● LIVE</span></div><div className="terminal-output"><span className="lime-text">➜</span> npm run build <span className="muted">— production ready</span></div><div className="terminal-progress"><i /></div><div className="terminal-foot mono"><span>BUILD SUCCESSFUL</span><span>0 ERRORS&nbsp; / &nbsp;0 LIMITS</span></div></div>
      </div>
      <div className="workstation-foot mono"><span>FIG. 01 — THE BUILDER&apos;S WORKSPACE</span><span>↑ KEEP GOING</span></div>
    </div>
  )
}

export default function ChiveroHome() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  return (
    <main id="home">
      <header className="site-header">
        <div className="nav-wrap"><Brand /><nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation"><a href="#home" onClick={closeMenu}>Home</a><a href="#explore" onClick={closeMenu}>Explore Courses</a><a href="#paths" onClick={closeMenu}>Learning Paths</a><a href="#about" onClick={closeMenu}>About</a></nav><div className="nav-actions"><a className="sign-in" href="#join">Sign in</a><a className="button button-lime nav-cta" href="#explore">GET STARTED <ArrowRight size={14} /></a></div><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button></div>
      </header>

      <section className="hero section-grid" aria-labelledby="hero-title"><div className="hero-inner page-width"><div className="hero-copy"><p className="eyebrow"><span className="eyebrow-rule" /> THE FUTURE IS BUILT, NOT WAITED FOR.</p><h1 id="hero-title">LEARN CODE.<br /><span className="lime-text">BUILD</span> WHAT&apos;S<br />NEXT<span className="lime-text">.</span></h1><p className="hero-description">From your first line of code to building intelligent systems. Master the technologies shaping tomorrow with Chivero.</p><div className="hero-actions"><a className="button button-lime" href="#explore">EXPLORE COURSES <ArrowRight size={15} /></a><a className="button button-outline" href="#paths">START LEARNING <ArrowDownRight size={15} /></a></div><p className="hero-note mono"><span>↳</span> One platform. Every possibility.</p></div><Workstation /></div><div className="hero-bottom page-width mono"><span>INDEPENDENT MINDS. PRACTICAL SKILLS.</span><a href="#explore">SCROLL TO EXPLORE <span>↓</span></a></div></section>

      <section className="section categories-section" id="explore"><div className="page-width"><div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-rule" /> THE CHIVERO CURRICULUM</p><h2>THE ENTIRE TECH WORLD.<br /><span className="lime-text">ONE PLACE.</span></h2></div><p className="section-intro">Explore the technologies, tools, and disciplines that turn ideas into real products.</p></div><div className="category-grid">{categories.map(({ n, title, detail, icon: Icon, mark }) => <a className="category-card" href="#paths" key={n}><div className="category-card-top"><span className="mono category-number">{n} /</span><Icon size={17} strokeWidth={1.5} /></div><div className="category-mark mono" aria-hidden="true">{mark}</div><h3>{title}</h3><p>{detail}</p><span className="card-arrow"><ArrowUpRight size={15} /></span></a>)}</div></div></section>

      <section className="section paths-section" id="paths"><div className="page-width"><div className="section-heading paths-heading"><div><p className="eyebrow"><span className="eyebrow-rule" /> STRUCTURED FOR MOMENTUM</p><h2>DON&apos;T JUST LEARN.<br /><span className="lime-text">BECOME.</span></h2></div><p className="section-intro">Clear routes through a fast-moving world. Choose a direction, build a foundation, keep leveling up.</p></div><div className="path-list">{paths.map((path, index) => <a className="path-row" href="#join" key={path.id}><div className="path-id mono">{path.id}</div><div className="path-main"><h3>{path.title}</h3><p>{path.description}</p></div><div className="path-meta"><span className="mono path-level">{path.level}</span><span className="mono path-stack">{path.stack}</span></div><span className="path-arrow"><ArrowUpRight size={19} /></span><span className="path-index mono">0{index + 1}</span></a>)}</div></div></section>

      <section className="section about-section" id="about"><div className="page-width"><div className="about-heading"><p className="eyebrow"><span className="eyebrow-rule" /> WHY CHIVERO</p><h2>BUILT FOR THE NEXT<br />GENERATION OF <span className="lime-text">BUILDERS.</span></h2></div><div className="reason-grid">{reasons.map(([n, title, text]) => <article className="reason" key={n}><span className="reason-number mono">{n} —</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="section build-section"><div className="page-width build-layout"><div className="build-copy"><p className="eyebrow"><span className="eyebrow-rule" /> LEARN THROUGH MAKING</p><h2>YOUR NEXT BIG THING STARTS WITH <span className="lime-text">ONE LINE OF CODE.</span></h2><p className="build-description">Reading is a start. Making is where it clicks. Learn by shipping small, useful projects that grow into work you&apos;re proud to put your name on.</p><ul className="project-list"><li><span className="mono">01</span> Build a website from scratch</li><li><span className="mono">02</span> Develop a full-stack application</li><li><span className="mono">03</span> Create an AI-powered assistant</li><li><span className="mono">04</span> Build an automated workflow</li></ul><a className="text-link" href="#paths">START BUILDING <ArrowRight size={15} /></a></div><div className="project-editor"><div className="project-editor-top mono"><span>PROJECT / FIRST PRINCIPLES</span><span>●&nbsp; READY</span></div><div className="project-editor-code mono"><p><span className="line-no">01</span><span className="code-comment">// the best way to learn is to make</span></p><p><span className="line-no">02</span><span><b>import</b> {'{'} <i>curiosity</i> {'}'} <b>from</b> <u>&apos;you&apos;</u></span></p><p><span className="line-no">03</span>&nbsp;</p><p><span className="line-no">04</span><b>const</b> <strong>project</strong> = {'{'}</p><p><span className="line-no">05</span>&nbsp;&nbsp; idea: <i>&apos;something useful&apos;</i>,</p><p><span className="line-no">06</span>&nbsp;&nbsp; effort: <i>&apos;consistent&apos;</i>,</p><p><span className="line-no">07</span>&nbsp;&nbsp; outcome: <i>&apos;real&apos;</i></p><p><span className="line-no">08</span>{'}'}</p><p><span className="line-no">09</span>&nbsp;</p><p><span className="line-no">10</span><b>await</b> <strong>ship</strong>(project)<i className="cursor" /></p></div><div className="project-editor-bottom mono"><span>CHIVERO LABS</span><span>LEARN → BUILD → REPEAT</span></div></div></div></section>

      <section className="join-section section-grid" id="join"><div className="page-width join-inner"><p className="eyebrow"><span className="eyebrow-rule" /> YOUR NEXT CHAPTER STARTS HERE</p><h2>THE WORLD IS<br />BEING CODED.<br /><span className="lime-text">LEARN TO WRITE IT.</span></h2><div className="join-bottom"><p>Your journey into technology starts here.<br />Discover what you can build with Chivero.</p><a className="button button-lime" href="mailto:hello@chivero.com?subject=Join%20Chivero">JOIN CHIVERO <ArrowRight size={15} /></a></div></div></section>

      <footer className="site-footer"><div className="page-width"><div className="footer-main"><div className="footer-brand"><Brand /><p>A place to learn the tools, thinking, and craft behind what comes next.</p></div><div className="footer-column"><h2>EXPLORE</h2><a href="#explore">Courses</a><a href="#paths">Learning Paths</a><a href="#explore">Technologies</a></div><div className="footer-column"><h2>COMPANY</h2><a href="#about">About</a><a href="mailto:hello@chivero.com">Contact</a></div><div className="footer-column"><h2>LEGAL</h2><a href="#legal">Privacy Policy</a><a href="#legal">Terms</a></div></div><div className="footer-bottom mono"><span>© 2026 CHIVERO. BUILT FOR WHAT&apos;S NEXT.</span><a href="#home">BACK TO TOP ↑</a></div></div></footer>
    </main>
  )
}
