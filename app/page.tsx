"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, RotateCcw, Volume2, VolumeX } from "lucide-react";

type Project = {
  title: string;
  description: string;
  tags: string[];
  repoUrl: string;
  liveUrl?: string;
  imageUrl?: string;
};

const projects: Project[] = [
  {
    title: "DocuChat",
    description: "A multi-tenant PDF RAG platform with isolated conversations, grounded answers, secure sessions, and retrieval built for useful document intelligence.",
    tags: ["React 19", "FastAPI", "Qdrant", "MongoDB Atlas", "Groq"],
    liveUrl: "https://docu-chat-tns.vercel.app/",
    repoUrl: "https://github.com/TNS119/DocuChat-1.0v",
  },
  {
    title: "MILTRACK",
    description: "A multi-base asset management system with role-aware operations, transactional inventory flows, audit logs, and live stock insight.",
    tags: ["React", "Node.js", "PostgreSQL", "JWT", "RBAC"],
    liveUrl: "https://miltrack-seven.vercel.app/",
    repoUrl: "https://github.com/TNS119/MILTRACK",
  },
  {
    title: "Kritunga Website",
    description: "A hospitality monorepo with scrollytelling, reservation and order workflows, and a decoupled frontend and API.",
    tags: ["Next.js 14", "TypeScript", "Express", "Prisma", "Tailwind CSS"],
    liveUrl: "https://kritunganlg.tns119.dpdns.org/",
    repoUrl: "https://github.com/TNS119/KritungaWebsite-",
    imageUrl: "/assets/kritunga-preview.jpg",
  },
];

const additionalProjects = [
  ["PlacementGenie", "AI-powered placement platform", "https://github.com/TNS119/PlacementGenie"],
  ["Nexora / VoiceLock AI", "Real-time synthetic voice and scam-call intervention", "https://github.com/TNS119/Nexora"],
  ["FormAloud", "Telugu voice-based form automation", "https://github.com/TNS119/FormAloud"],
  ["SnapTutor", "AI vision chatbot", "https://github.com/TNS119/SnapTutor"],
  ["AI Travel Guide", "AI-assisted travel planning", "https://github.com/TNS119/AI_TRAVEL_GUIDE"],
  ["AgenticAudit", "AI-assisted review and automation", "https://github.com/TNS119/AgenticAudit"],
];

const workflows = [
  ["Understand the workflow", "Start with the people, data, and friction behind the request before choosing a tool or architecture.", "Map the people, handoffs, and data before deciding what to build."],
  ["Build across the stack", "Connect responsive interfaces with APIs, authentication, databases, and AI workflows that suit the product need.", "Connect the interface, service, and data model around one clear outcome."],
  ["Make it trustworthy", "Use validation, role-aware access, clear feedback, and maintainable structure so the system can be used with confidence.", "Make behaviour visible, permissions clear, and feedback easy to act on."],
] as const;

export default function Home() {
  const name = "Nikhilendar Sai Tirupathi";
  const [typedName, setTypedName] = useState("");
  const [videoEnded, setVideoEnded] = useState(false);
  const [muted, setMuted] = useState(true);
  const [workflow, setWorkflow] = useState(0);
  const skills = useMemo(() => ["Next.js", "FastAPI", "RAG systems", "PostgreSQL", "LLM workflows"], []);
  const [skillIndex, setSkillIndex] = useState(0);
  const [isSkillChanging, setIsSkillChanging] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setTypedName((value) => value.length < name.length ? name.slice(0, value.length + 1) : value), 90);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let transitionTimer = 0;
    const timer = window.setInterval(() => {
      setIsSkillChanging(true);
      transitionTimer = window.setTimeout(() => {
        setSkillIndex((value) => (value + 1) % skills.length);
        setIsSkillChanging(false);
      }, 260);
    }, 2200);
    return () => { window.clearInterval(timer); window.clearTimeout(transitionTimer); };
  }, [skills]);

  return (
    <div className="page-shell">
      <header className="site-header glass">
        <a className="brand" href="#home"><span className="brand-mark">N</span><span>Nikhilendar Sai Tirupathi</span></a>
        <nav className="nav-links" aria-label="Primary navigation"><a href="#about">About</a><a href="#projects">Projects</a><a href="#approach">Approach</a><a href="#skills">Skills</a><a href="#strengths">Strengths</a><a href="#journey">Journey</a><a href="#credentials">Credentials</a><a href="#contact">Contact</a></nav>
        <a className="header-cta" href="#contact">Let&apos;s connect</a>
      </header>

      <main>
        <section className={`hero ${videoEnded ? "is-intro-complete" : ""}`} id="home">
          <img className="hero-fallback" src="/assets/portfolio-Hero-image.png" alt="" aria-hidden="true" />
          <video className="hero-media" autoPlay muted={muted} playsInline preload="auto" poster="/assets/portfolio-Hero-image.png" onCanPlay={(event) => { const video = event.currentTarget; if (!video.paused) return; void video.play().catch(() => { setMuted(true); video.muted = true; void video.play().catch(() => undefined); }); }} onEnded={(event) => { event.currentTarget.muted = true; setMuted(true); setVideoEnded(true); }}>
            <source src="/assets/portfolio-hero1.mp4" type="video/mp4" />
          </video>
          <div className="hero-content">
            <p className="eyebrow">Software Engineer · Full-Stack Developer · AI Application Builder</p>
            <h1 className="typing-title">{typedName}</h1>
            <p className="hero-skill-line">Building practical products with <span className={`rotating-skill ${isSkillChanging ? "is-changing" : ""}`}>{skills[skillIndex]}</span></p>
            <div className="hero-actions"><a className="primary-action" href="#projects">View projects</a><a className="secondary-action glass" href="#contact">Let&apos;s talk</a></div>
          </div>
          <div className="hero-video-controls" aria-label="Video controls">
            {videoEnded && <button className="intro-replay glass" type="button" onClick={() => { const video = document.querySelector<HTMLVideoElement>(".hero-media"); setVideoEnded(false); setMuted(false); if (video) { video.currentTime = 0; video.muted = false; void video.play().catch(() => { video.muted = true; setMuted(true); }); } }}><RotateCcw size={18} /> Explore intro</button>}
            <button className="sound-toggle glass" type="button" aria-label={muted ? "Unmute video" : "Mute video"} onClick={() => setMuted((value) => !value)}>{muted ? <VolumeX size={22} /> : <Volume2 size={22} />}</button>
          </div>
        </section>

        <section className="stats-band" aria-label="Portfolio highlights"><div className="stat glass"><strong>B.Tech &apos;26</strong><span>Electrical and Electronics Engineering</span></div><div className="stat glass"><strong>7.8 CGPA</strong><span>Bharat Institute of Engineering and Technology</span></div><div className="stat glass"><strong>NxtWave</strong><span>CCBP 4.0 full-stack development programme</span></div></section>

        <section className="section profile-section" id="about"><div className="profile-intro"><p className="eyebrow">About me</p><h2>An engineer who likes solving the whole problem</h2><p className="section-copy">I connect product thinking with implementation across interfaces, APIs, data systems, and applied AI workflows. My current direction is full-stack and forward-deployed engineering.</p></div><aside className="profile-facts glass"><p><span>Based in</span> Hyderabad, Telangana, India</p><p><span>Direction</span> Software, full-stack, backend, AI application, and FDE roles</p><p><span>Building toward</span> Next.js-first production systems</p></aside></section>

        <section className="section" id="projects"><div className="section-heading"><p className="eyebrow">Selected work</p><h2>Systems built for real-world workflows</h2><p className="section-copy">Live projects render their original interface directly in the card. Source-driven projects link straight to their architecture and implementation.</p></div><div className="project-grid">{projects.map((project) => <article className="project-card glass" key={project.title}><div>{project.imageUrl ? <a className="project-preview project-live-preview" href={project.liveUrl || project.repoUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live interface`}><img src={project.imageUrl} alt={`${project.title} interface preview`} loading="lazy" /><span className="project-preview-label">Live interface</span></a> : project.liveUrl ? <a className="project-preview project-live-preview" href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live interface`}><iframe src={project.liveUrl} title={`${project.title} live preview`} loading="lazy" tabIndex={-1} /><span className="project-preview-label">Live interface</span></a> : <a className="project-preview project-source-preview" href={project.repoUrl} target="_blank" rel="noreferrer"><span>Explore source architecture</span><ArrowUpRight size={20} /></a>}<h3>{project.title}</h3><p>{project.description}</p><div className="project-links">{project.liveUrl && <a className="project-link" href={project.liveUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a>}<a className="project-link project-source-link" href={project.repoUrl} target="_blank" rel="noreferrer">Source <ArrowUpRight size={15} /></a></div></div><div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</div><div className="project-archive"><p className="eyebrow">Additional work</p><div className="project-archive-list">{additionalProjects.map(([title, detail, href]) => <a className="additional-project" href={href} target="_blank" rel="noreferrer" key={title}><span><strong>{title}</strong><small>{detail}</small></span><ArrowUpRight size={18} /></a>)}</div></div></section>

        <section className="section" id="approach"><div className="section-heading"><p className="eyebrow">How I work</p><h2>From problem context to dependable delivery</h2></div><div className="workflow-grid" role="tablist">{workflows.map(([title, detail], index) => <button className={`workflow-step glass ${workflow === index ? "is-active" : ""}`} type="button" role="tab" aria-selected={workflow === index} onClick={() => setWorkflow(index)} key={title}><span className="step-number">0{index + 1}</span><h3>{title}</h3><p>{detail}</p></button>)}</div><div className="workflow-detail glass"><span className="workflow-detail-label">Current focus</span><strong>{workflows[workflow][2]}</strong><p>{workflows[workflow][1]}</p></div></section>

        <section className="section split-section" id="skills"><div><p className="eyebrow">Technical skills</p><h2>Close to the user, across the stack</h2><p className="section-copy">My technical practice covers the path from responsive interfaces and APIs to retrieval, embeddings, workflow automation, and dependable AI experiences. I use each project to deepen both implementation skill and product judgment.</p></div><div className="technical-groups glass" aria-label="Technical skills"><div><h3>AI and automation</h3><p>LLMs, RAG, LangChain, LangGraph, embeddings, semantic search, ChromaDB, Qdrant, prompt engineering, AI evaluation, n8n</p></div><div><h3>Product engineering</h3><p>React, React Hooks, Next.js, JavaScript, Python, FastAPI, Node.js, Express, REST API design, authentication, validation, asynchronous workflows</p></div><div><h3>Data and reliability</h3><p>PostgreSQL, MongoDB Atlas, MySQL, SQLite, vector databases, Cloudinary, Modal, SQL, JWT, RBAC, transactions, audit logs</p></div><div><h3>Tools and practices</h3><p>Git, GitHub, VS Code, Cursor IDE, Google Colab, API integration, debugging, responsive UI, modular architecture, DSA, OOP, DBMS</p></div></div></section>

        <section className="section" id="strengths"><div className="section-heading"><p className="eyebrow">Working strengths</p><h2>The skills behind the implementation</h2></div><div className="strength-grid"><article className="strength-item glass"><h3>Product thinking</h3><p>I frame technical decisions around the user workflow, practical constraints, and the outcome that matters.</p></article><article className="strength-item glass"><h3>Clear communication</h3><p>I enjoy explaining systems, asking useful questions, and keeping product and engineering context connected.</p></article><article className="strength-item glass"><h3>Ownership</h3><p>I take a feature from rough idea through debugging, validation, and the details that make it reliable.</p></article><article className="strength-item glass"><h3>Analytical problem solving</h3><p>I approach unfamiliar problems by breaking them into observable parts, testing assumptions, and iterating quickly.</p></article><article className="strength-item glass"><h3>Learning by building</h3><p>I use smaller experiments to test an interaction or technology before carrying that learning into a larger product.</p></article></div></section>

        <section className="section" id="journey"><div className="section-heading"><p className="eyebrow">Learning journey</p><h2>A practical foundation for product engineering</h2></div><div className="journey-grid"><article className="journey-item glass"><p className="journey-date">2020 - 2023</p><h3>Diploma, Electrical and Electronics Engineering</h3><p>Jawaharlal Nehru Government Polytechnic, Hyderabad. Completed with 86%.</p></article><article className="journey-item glass"><p className="journey-date">2023 - 2026</p><h3>B.Tech, Electrical and Electronics Engineering</h3><p>Bharat Institute of Engineering and Technology, Hyderabad. Graduated with a 7.8 CGPA.</p></article><article className="journey-item glass"><p className="journey-date">2023 - 2026</p><h3>NxtWave CCBP 4.0 Academy</h3><p>Project-based full-stack learning across Python, JavaScript, SQL, responsive web development, Node.js, React, and databases.</p></article><article className="journey-item glass"><p className="journey-date">Current focus</p><h3>Forward Deployed Engineering</h3><p>Growing deeper in system design, cloud deployment, DSA, LLMs, AI agents, vector search, AI evaluation, and practical software engineering.</p></article></div></section>

        <section className="section credentials-section" id="credentials"><div className="section-heading"><p className="eyebrow">Credentials</p><h2>Learning backed by consistent practice</h2></div><div className="credential-list glass"><p><strong>HackerRank</strong><span>Software Engineer Intern Certificate</span></p><p><strong>NxtWave</strong><span>Generative AI Fundamentals, React JS, Node JS, Developer Foundations</span></p><p><strong>NxtWave</strong><span>Introduction to Databases, Introduction to Operating Systems, XPM 4.0 Fundamentals</span></p><p><strong>NxtWave</strong><span>Responsive Web Design using Flexbox and dynamic web application development</span></p><p><strong>AI Evals for Everyone</strong><span>Evaluation datasets, relevance, hallucination, safety, tracing, monitoring, and Arize AI</span></p><p><strong>Applied AI workshops</strong><span>Build Your Own AI Vision Chatbot, LevelX AI Travel Guide, Academy Exclusive Podcast, and be10X AI Tools and Claude Workshop</span></p></div></section>

        <section className="contact-section glass" id="contact"><div className="contact-intro"><p className="eyebrow">Available for work</p><h2>Let&apos;s solve a real problem.</h2><p>Open to software engineering, full-stack, backend, AI application, and product-oriented technical opportunities. I bring curiosity, ownership, analytical thinking, communication, and a habit of learning by building.</p></div><div className="contact-panel contact-panel-simple"><div className="contact-actions" aria-label="Professional profiles"><a className="secondary-action glass" href="https://www.linkedin.com/in/t-nikhiendar-sai/" target="_blank" rel="noreferrer">LinkedIn</a><a className="secondary-action glass" href="https://github.com/TNS119" target="_blank" rel="noreferrer">GitHub</a><a className="secondary-action glass" href="https://x.com/TNS__25119" target="_blank" rel="noreferrer">X</a></div></div></section>
      </main>
    </div>
  );
}
