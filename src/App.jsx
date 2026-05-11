import { useState, useEffect, useRef } from "react";

const COLORS = {
  bg: "#080c10", bg2: "#0d1117", surface: "#111820", surface2: "#16202c",
  accent: "#00e5ff", accent2: "#7b61ff", accent3: "#00ffb2",
  text: "#e8f0fe", muted: "#6b7fa3", border: "rgba(0,229,255,0.12)",
};

const skills = [
  { icon: "🧠", title: "AI / ML", tags: ["Machine Learning","Deep Learning","NLP","CNN","Supervised Learning","LoRA Fine-Tuning","Hyperparameter Tuning","Ensemble Methods"] },
  { icon: "📚", title: "Frameworks & Libraries", tags: ["Scikit-learn","TensorFlow","Keras","MediaPipe","OpenCV","Pandas","NumPy","Matplotlib","Node.js"] },
  { icon: "💻", title: "Languages", tags: ["Python","JavaScript","C","C++","Java","PHP"] },
  { icon: "🌐", title: "Web Development", tags: ["HTML5","CSS3","JavaScript","Tailwind CSS","REST APIs","PHP"] },
  { icon: "🗄️", title: "Databases", tags: ["MySQL","MongoDB"] },
  { icon: "🛠️", title: "Tools & Platforms", tags: ["Git","GitHub","VS Code","Jupyter Notebook","Google Colab"] },
];

const projects = [
  { num:"01", badge:"NLP · LLM", badgeType:"ai", name:"AI Chat X Bot", desc:"Fine-tuned Meta Llama 3.2 with LoRA adapter on a custom dataset for emotionally-aware dialogue. Built an eager-learner architecture for real-time intent recognition and adaptive tone response.", tech:["Meta Llama 3.2","LoRA","Node.js","NLP","HTML/CSS/JS"] },
  { num:"02", badge:"CV · DL", badgeType:"ml", name:"Air Canvas", desc:"CNN model (Keras + EMNIST) achieving 82% accuracy in real-time handwritten alphanumeric recognition. Implemented touchless canvas drawing using MediaPipe hand tracking and OpenCV.", tech:["Python","OpenCV","MediaPipe","Keras","TensorFlow"] },
  { num:"03", badge:"ML · Forecasting", badgeType:"ml", name:"Solar Power Forecasting", desc:"Reduced MAE by 23% over a linear baseline using Random Forest Regressor for non-linear weather-to-output prediction. Applicable to smart grid and renewable energy planning.", tech:["Python","Scikit-learn","Pandas","NumPy","Matplotlib"] },
  { num:"04", badge:"ML · Regression", badgeType:"ml", name:"EV Demand Prediction", desc:"Optimized Random Forest via RandomizedSearchCV for reliable regional EV adoption forecasts. Evaluated with MAE to support infrastructure planning and EV policy decisions.", tech:["Python","Scikit-learn","Pandas","NumPy"] },
  { num:"05", badge:"Full-Stack · AI", badgeType:"fs", name:"PeacePulse", desc:"Mental health web app with AURA — an AI chatbot with keyword-based intent detection and empathetic responses. Features mood tracker, book suggestions, and motivational content.", tech:["HTML","Tailwind CSS","JavaScript","MongoDB","NLP"] },
  { num:"06", badge:"Full-Stack", badgeType:"fs", name:"College Management System", desc:"Role-based web app automating student management, attendance, exam scheduling, and fee tracking for 500+ records. Secured against SQL injection with parameterized queries.", tech:["PHP","MySQL","HTML","CSS","JavaScript"] },
];

const experience = [
  { icon:"🤖", role:"AI/ML Intern", company:"Infoxoras Pvt. Ltd. · Ahmedabad, Gujarat", period:"May 2025 – June 2025", bullets:["Applied NLP techniques and ML algorithms on real-world datasets, improving data processing pipeline efficiency.","Trained and evaluated classification and regression models using Python (Scikit-learn, Pandas, NumPy).","Explored modern AI/ML concepts including text preprocessing, feature engineering, and model validation."] },
  { icon:"⚙️", role:"Software Development Intern (.NET)", company:"Microvista Technologies Pvt. Ltd. · Ahmedabad, Gujarat", period:"Jan 2024 – Mar 2024", bullets:["Developed and maintained web application modules using the .NET framework and C#.","Collaborated with senior developers in an Agile environment, participating in code reviews and sprint planning.","Gained exposure to end-to-end SDLC including requirements gathering, development, and testing."] },
];

// ─── Hooks ───────────────────────────────────────────────────────────────────

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.unobserve(el); }
    }, { threshold: 0.08 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

// ─── Shared Components ────────────────────────────────────────────────────────

function RevealBox({ children, delay = 0, style = {} }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.7s ${delay}ms, transform 0.7s ${delay}ms`,
      ...style
    }}>
      {children}
    </div>
  );
}

function Tag({ children }) {
  return (
    <span style={{
      fontFamily:"'DM Mono',monospace", fontSize:"0.65rem",
      padding:"4px 10px", borderRadius:2,
      background:"rgba(0,229,255,0.06)", border:`1px solid rgba(0,229,255,0.12)`,
      color:COLORS.muted, letterSpacing:"0.04em", display:"inline-block"
    }}>{children}</span>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{
      fontFamily:"'DM Mono',monospace", fontSize:"0.7rem", color:COLORS.accent,
      letterSpacing:"0.2em", textTransform:"uppercase", marginBottom:12,
      display:"flex", alignItems:"center", gap:10
    }}>
      <span style={{ opacity:0.4 }}>//</span>{children}
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <h2 style={{
      fontFamily:"'Syne',sans-serif", fontSize:"clamp(2rem,4vw,3rem)",
      fontWeight:700, lineHeight:1.15, marginBottom:48
    }}>{children}</h2>
  );
}

// ─── Cursor ───────────────────────────────────────────────────────────────────

function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mouse = useRef({ x:0, y:0 });
  const ring = useRef({ x:0, y:0 });

  useEffect(() => {
    const move = e => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + "px";
        dotRef.current.style.top  = e.clientY + "px";
      }
    };
    let raf;
    const animate = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.12;
      ring.current.y += (mouse.current.y - ring.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = ring.current.x + "px";
        ringRef.current.style.top  = ring.current.y + "px";
      }
      raf = requestAnimationFrame(animate);
    };
    window.addEventListener("mousemove", move);
    raf = requestAnimationFrame(animate);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div ref={dotRef} style={{ position:"fixed", width:10, height:10, background:COLORS.accent, borderRadius:"50%", pointerEvents:"none", zIndex:9999, transform:"translate(-50%,-50%)", mixBlendMode:"difference" }} />
      <div ref={ringRef} style={{ position:"fixed", width:36, height:36, border:"1.5px solid rgba(0,229,255,0.5)", borderRadius:"50%", pointerEvents:"none", zIndex:9998, transform:"translate(-50%,-50%)" }} />
    </>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const scroll = id => document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });
  const links = ["about","skills","projects","experience","contact"];

  return (
    <nav style={{
      position:"fixed", top:0, left:0, right:0, zIndex:100,
      padding: scrolled ? "12px 48px" : "18px 48px",
      display:"flex", alignItems:"center", justifyContent:"space-between",
      background:"rgba(8,12,16,0.92)", backdropFilter:"blur(20px)",
      borderBottom:`1px solid ${COLORS.border}`, transition:"padding 0.3s"
    }}>
      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"1.35rem", color:COLORS.accent, letterSpacing:"0.04em" }}>MG.</div>
      <div style={{ display:"flex", gap:32 }}>
        {links.map(l => (
          <button key={l} onClick={() => scroll(l)} style={{
            fontFamily:"'DM Mono',monospace", fontSize:"0.75rem",
            color: active===l ? COLORS.accent : COLORS.muted,
            background:"none", border:"none", cursor:"pointer",
            letterSpacing:"0.08em", textTransform:"uppercase",
            transition:"color 0.2s", padding:"4px 0",
            borderBottom: active===l ? `1px solid ${COLORS.accent}` : "1px solid transparent"
          }}>{l}</button>
        ))}
      </div>
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  const [counts, setCounts] = useState({ gpa:0, proj:0, intern:0 });
  const [ref, visible] = useReveal();

  useEffect(() => {
    if (!visible) return;
    const targets = { gpa:8.02, proj:6, intern:2 };
    const dur = 1400; const start = Date.now();
    const tick = () => {
      const p = Math.min((Date.now()-start)/dur, 1);
      const ease = 1 - Math.pow(1-p, 3);
      setCounts({ gpa:+(targets.gpa*ease).toFixed(2), proj:Math.round(targets.proj*ease), intern:Math.round(targets.intern*ease) });
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [visible]);

  return (
    <div id="hero" style={{ minHeight:"100vh", display:"flex", alignItems:"center", padding:"120px 48px 60px", position:"relative", overflow:"hidden", background:COLORS.bg }}>

      {/* Injected global styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400&family=Outfit:wght@300;400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin:0; padding:0; }
        body { background:#080c10; color:#e8f0fe; font-family:'Outfit',sans-serif; cursor:none; overflow-x:hidden; }
        html { scroll-behavior:smooth; }
        input, textarea, button { font-family:'Outfit',sans-serif; }
        ::-webkit-scrollbar { width:5px; }
        ::-webkit-scrollbar-track { background:#0d1117; }
        ::-webkit-scrollbar-thumb { background:#1e2e3d; border-radius:3px; }
        @keyframes float  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-22px)} }
        @keyframes pulse  { 0%,100%{opacity:1} 50%{opacity:0.3} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      {/* Grid bg */}
      <div style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(rgba(0,229,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,229,255,0.03) 1px,transparent 1px)", backgroundSize:"60px 60px", pointerEvents:"none" }} />

      {/* Orbs */}
      {[
        { w:520, h:520, c:"rgba(0,229,255,0.06)",  top:-100, right:-80,  left:"auto", bottom:"auto", delay:0 },
        { w:340, h:340, c:"rgba(123,97,255,0.08)", top:"auto", right:"auto", left:100, bottom:0, delay:-3 },
        { w:220, h:220, c:"rgba(0,255,178,0.05)",  top:"40%", right:"25%", left:"auto", bottom:"auto", delay:-5 },
      ].map((o,i) => (
        <div key={i} style={{ position:"absolute", width:o.w, height:o.h, background:o.c, borderRadius:"50%", filter:"blur(80px)", top:o.top, bottom:o.bottom, left:o.left, right:o.right, animation:`float ${8+i*1.5}s ease-in-out ${o.delay}s infinite`, pointerEvents:"none" }} />
      ))}

      <div style={{ position:"relative", zIndex:1, maxWidth:800 }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:8, fontFamily:"'DM Mono',monospace", fontSize:"0.72rem", color:COLORS.accent, letterSpacing:"0.14em", border:`1px solid ${COLORS.border}`, padding:"6px 14px", borderRadius:2, marginBottom:28, animation:"fadeUp 0.8s ease both" }}>
          <span style={{ width:6, height:6, background:COLORS.accent, borderRadius:"50%", animation:"pulse 2s infinite", flexShrink:0 }} />
          Available for Opportunities
        </div>

        <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(3.2rem,7vw,6.5rem)", fontWeight:800, lineHeight:1.0, letterSpacing:"-0.02em", animation:"fadeUp 0.8s 0.15s ease both" }}>
          Manthan<br /><span style={{ color:COLORS.accent }}>Gajjar</span>
        </h1>

        <p style={{ fontFamily:"'DM Mono',monospace", fontSize:"clamp(0.85rem,2vw,1.1rem)", color:COLORS.muted, marginTop:16, letterSpacing:"0.04em", animation:"fadeUp 0.8s 0.3s ease both" }}>
          AI/ML Engineer &nbsp;·&nbsp; Full-Stack Developer &nbsp;·&nbsp; B.E. IT Graduate
        </p>

        <p style={{ marginTop:28, maxWidth:560, fontSize:"1.05rem", color:"rgba(232,240,254,0.65)", lineHeight:1.8, animation:"fadeUp 0.8s 0.45s ease both" }}>
          Building intelligent systems at the intersection of machine learning and elegant software. Passionate about turning raw data into meaningful predictions and crafting seamless user experiences.
        </p>

        <div style={{ display:"flex", gap:16, marginTop:44, flexWrap:"wrap", animation:"fadeUp 0.8s 0.6s ease both" }}>
          <HeroBtn primary onClick={() => document.getElementById("projects")?.scrollIntoView({behavior:"smooth"})}>View Projects →</HeroBtn>
          <HeroBtn onClick={() => document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})}>Get In Touch</HeroBtn>
        </div>

        <div ref={ref} style={{ display:"flex", gap:48, marginTop:64, animation:"fadeUp 0.8s 0.75s ease both" }}>
          {[{ n: counts.gpa.toFixed(2), l:"GPA / 10.0" }, { n:`${counts.proj}+`, l:"Projects Built" }, { n: counts.intern, l:"Internships" }].map(s => (
            <div key={s.l}>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"2rem", fontWeight:700, color:COLORS.accent }}>{s.n}</div>
              <div style={{ fontSize:"0.72rem", color:COLORS.muted, letterSpacing:"0.08em", marginTop:4 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HeroBtn({ children, primary, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        fontFamily:"'DM Mono',monospace", fontSize:"0.78rem", letterSpacing:"0.1em",
        padding:"14px 28px", borderRadius:3, cursor:"pointer", transition:"all 0.25s",
        background: primary ? COLORS.accent : "transparent",
        color: primary ? "#080c10" : hov ? COLORS.accent : COLORS.muted,
        border: primary ? "none" : `1px solid ${hov ? COLORS.accent : COLORS.border}`,
        boxShadow: primary && hov ? "0 0 40px rgba(0,229,255,0.45)" : primary ? "0 0 24px rgba(0,229,255,0.25)" : "none",
        transform: hov ? "translateY(-2px)" : "none",
      }}>
      {children}
    </button>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────

function About() {
  return (
    <section id="about" style={{ padding:"96px 48px", maxWidth:1200, margin:"0 auto" }}>
      <SectionLabel>About Me</SectionLabel>
      <SectionTitle>Who I <span style={{ color:COLORS.accent }}>Am</span></SectionTitle>
      <RevealBox style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:64, alignItems:"center" }}>
        <div>
          {[
            "I'm a B.E. Information Technology graduate from L.D.R.P. Institute of Technology and Research, Gujarat, with a strong academic record and hands-on experience in AI/ML and full-stack development.",
            "I've completed two industry internships — one at Infoxoras Pvt. Ltd. working on NLP and ML pipelines, and another at Microvista Technologies in .NET software development. I love building systems that actually solve problems.",
            "Currently seeking entry-level roles in AI/ML Engineering, Software Development, or Full-Stack Web Development where I can apply and grow my skills."
          ].map((p,i) => <p key={i} style={{ fontSize:"1rem", color:"rgba(232,240,254,0.7)", lineHeight:1.85, marginBottom:16 }}>{p}</p>)}
          <div style={{ display:"flex", flexDirection:"column", gap:12, marginTop:28 }}>
            {["Python, TensorFlow, Keras, Scikit-learn","NLP, CNN, Deep Learning, Model Fine-Tuning","Node.js, HTML/CSS/JS, PHP, MySQL, MongoDB","Ahmedabad, Gujarat, IN"].map(h => (
              <div key={h} style={{ display:"flex", alignItems:"center", gap:12, fontFamily:"'DM Mono',monospace", fontSize:"0.8rem", color:COLORS.muted }}>
                <span style={{ color:COLORS.accent3 }}>▸</span>{h}
              </div>
            ))}
          </div>
        </div>

        <div style={{ background:COLORS.surface, border:`1px solid ${COLORS.border}`, borderRadius:8, padding:36, position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:`linear-gradient(90deg,${COLORS.accent},${COLORS.accent2})` }} />
          <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:600, marginBottom:24, fontSize:"1.1rem" }}>Education</div>
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"4rem", fontWeight:800, color:COLORS.accent, lineHeight:1 }}>8.02</div>
          <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"0.72rem", color:COLORS.muted, marginTop:6, letterSpacing:"0.08em" }}>GPA — KADI SARVA VISHWAVIDYALAYA</div>
          <div style={{ marginTop:24, display:"flex", flexDirection:"column", gap:16 }}>
            {[
              { deg:"B.E. in Information Technology", school:"L.D.R.P. Institute of Technology and Research · 2026", accent:true },
              { deg:"Diploma in Computer Engineering", school:"Khyati School of Engineering · 2023 · GPA 8.72", accent:false }
            ].map((e,i) => (
              <div key={i} style={{ borderLeft:`2px solid ${e.accent?COLORS.accent:COLORS.border}`, paddingLeft:16 }}>
                <div style={{ fontSize:"0.85rem", fontWeight:500 }}>{e.deg}</div>
                <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"0.72rem", color:COLORS.muted, marginTop:3 }}>{e.school}</div>
              </div>
            ))}
          </div>
        </div>
      </RevealBox>
    </section>
  );
}

// ─── Skills ───────────────────────────────────────────────────────────────────

function SkillCard({ icon, title, tags }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
      background:COLORS.surface, border:`1px solid ${hov?"rgba(0,229,255,0.3)":COLORS.border}`,
      borderRadius:8, padding:28, transition:"all 0.3s",
      transform: hov ? "translateY(-4px)" : "none",
      boxShadow: hov ? "0 0 32px rgba(0,229,255,0.18)" : "none"
    }}>
      <div style={{ fontSize:"1.8rem", marginBottom:14 }}>{icon}</div>
      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:600, fontSize:"0.95rem", marginBottom:14, color:COLORS.accent }}>{title}</div>
      <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>{tags.map(t => <Tag key={t}>{t}</Tag>)}</div>
    </div>
  );
}

function Skills() {
  return (
    <div id="skills" style={{ background:COLORS.bg2 }}>
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"96px 48px 32px" }}>
        <SectionLabel>Technical Skills</SectionLabel>
        <SectionTitle>What I <span style={{ color:COLORS.accent }}>Know</span></SectionTitle>
      </div>
      <RevealBox style={{ maxWidth:1200, margin:"0 auto", padding:"0 48px", display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:20 }}>
        {skills.map(s => <SkillCard key={s.title} {...s} />)}
      </RevealBox>
      <div style={{ height:64 }} />
    </div>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────────

const badgeStyles = {
  ai: { bg:"rgba(123,97,255,0.15)", color:"#a78bfa", border:"1px solid rgba(123,97,255,0.2)" },
  ml: { bg:"rgba(0,229,255,0.1)",   color:COLORS.accent, border:`1px solid rgba(0,229,255,0.2)` },
  fs: { bg:"rgba(0,255,178,0.1)",   color:COLORS.accent3, border:"1px solid rgba(0,255,178,0.15)" },
};

function ProjectCard({ num, badge, badgeType, name, desc, tech }) {
  const [hov, setHov] = useState(false);
  const bs = badgeStyles[badgeType];
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
      background:COLORS.surface, border:`1px solid ${hov?"rgba(0,229,255,0.28)":COLORS.border}`,
      borderRadius:8, padding:28, transition:"all 0.3s",
      transform: hov ? "translateY(-4px)" : "none",
      boxShadow: hov ? "0 0 32px rgba(0,229,255,0.18)" : "none",
      display:"flex", flexDirection:"column", gap:14
    }}>
      <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between" }}>
        <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"0.65rem", color:COLORS.accent, opacity:0.5, letterSpacing:"0.1em" }}>{num}</span>
        <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"0.6rem", padding:"3px 9px", borderRadius:2, letterSpacing:"0.06em", background:bs.bg, color:bs.color, border:bs.border }}>{badge}</span>
      </div>
      <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"1.15rem", fontWeight:700 }}>{name}</div>
      <div style={{ fontSize:"0.88rem", color:"rgba(232,240,254,0.6)", lineHeight:1.7 }}>{desc}</div>
      <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginTop:"auto" }}>
        {tech.map(t => <span key={t} style={{ fontFamily:"'DM Mono',monospace", fontSize:"0.6rem", padding:"3px 8px", borderRadius:2, background:COLORS.surface2, color:COLORS.muted, letterSpacing:"0.04em" }}>{t}</span>)}
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" style={{ padding:"96px 48px", maxWidth:1200, margin:"0 auto" }}>
      <SectionLabel>Work</SectionLabel>
      <SectionTitle>Featured <span style={{ color:COLORS.accent }}>Projects</span></SectionTitle>
      <RevealBox style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))", gap:20 }}>
        {projects.map(p => <ProjectCard key={p.num} {...p} />)}
      </RevealBox>
    </section>
  );
}

// ─── Experience ───────────────────────────────────────────────────────────────

function ExperienceItem({ icon, role, company, period, bullets }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ display:"grid", gridTemplateColumns:"56px 1fr", gap:24, paddingBottom:44 }}>
      <div style={{ width:44, height:44, borderRadius:"50%", background:COLORS.surface, border:`1px solid ${hov?COLORS.accent:COLORS.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.1rem", flexShrink:0, zIndex:1, transition:"all 0.3s", boxShadow: hov?"0 0 16px rgba(0,229,255,0.2)":"none" }}>{icon}</div>
      <div style={{ background:COLORS.surface, border:`1px solid ${hov?"rgba(0,229,255,0.2)":COLORS.border}`, borderRadius:8, padding:"24px 28px", transition:"all 0.3s" }}>
        <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:600, fontSize:"1rem" }}>{role}</div>
        <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"0.75rem", color:COLORS.accent, marginTop:4 }}>{company}</div>
        <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"0.68rem", color:COLORS.muted, marginTop:2 }}>{period}</div>
        <ul style={{ marginTop:14, display:"flex", flexDirection:"column", gap:8 }}>
          {bullets.map((b,i) => (
            <li key={i} style={{ fontSize:"0.875rem", color:"rgba(232,240,254,0.65)", lineHeight:1.65, listStyle:"none", paddingLeft:18, position:"relative" }}>
              <span style={{ position:"absolute", left:0, color:COLORS.accent, fontSize:"1rem" }}>›</span>{b}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Experience() {
  return (
    <div id="experience" style={{ background:COLORS.bg2 }}>
      <section style={{ padding:"96px 48px", maxWidth:1200, margin:"0 auto" }}>
        <SectionLabel>Experience</SectionLabel>
        <SectionTitle>Where I've <span style={{ color:COLORS.accent }}>Worked</span></SectionTitle>
        <RevealBox>
          <div style={{ position:"relative" }}>
            <div style={{ position:"absolute", left:22, top:8, bottom:8, width:1, background:COLORS.border }} />
            {experience.map((e,i) => <ExperienceItem key={i} {...e} />)}
          </div>
        </RevealBox>
      </section>
    </div>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────

function ContactLink({ icon, label, value, href }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={href} target={href?.startsWith("http")?"_blank":undefined} rel="noopener noreferrer"
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ display:"flex", alignItems:"center", gap:16, padding:"18px 22px", background:COLORS.surface, border:`1px solid ${hov?"rgba(0,229,255,0.3)":COLORS.border}`, borderRadius:6, transition:"all 0.25s", textDecoration:"none", color:COLORS.text, transform: hov?"translateX(6px)":"none" }}>
      <div style={{ fontSize:"1.2rem", width:36, textAlign:"center" }}>{icon}</div>
      <div>
        <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"0.68rem", color:COLORS.muted }}>{label}</div>
        <div style={{ fontSize:"0.9rem", marginTop:2 }}>{value}</div>
      </div>
    </a>
  );
}

function Contact() {
  const [form, setForm] = useState({ name:"", email:"", message:"" });
  const [sent, setSent] = useState(false);

  const isFilled = form.name.trim() !== "" && form.email.trim() !== "" && form.message.trim() !== "";

  const handleSubmit = () => {
    if (!isFilled) return;
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`);
    window.location.href = `mailto:manthangajjar06@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => { setSent(false); setForm({ name:"", email:"", message:"" }); }, 3000);
  };

  const base = {
    background:COLORS.surface, border:`1px solid ${COLORS.border}`,
    borderRadius:4, padding:"12px 16px", color:COLORS.text,
    fontFamily:"'Outfit',sans-serif", fontSize:"0.9rem",
    outline:"none", width:"100%", transition:"border-color 0.2s, box-shadow 0.2s"
  };

  const focus = e => { e.target.style.borderColor="rgba(0,229,255,0.4)"; e.target.style.boxShadow="0 0 12px rgba(0,229,255,0.1)"; };
  const blur  = e => { e.target.style.borderColor=COLORS.border; e.target.style.boxShadow="none"; };

  return (
    <section id="contact" style={{ padding:"96px 48px", maxWidth:1200, margin:"0 auto" }}>
      <SectionLabel>Contact</SectionLabel>
      <SectionTitle>Let's <span style={{ color:COLORS.accent }}>Connect</span></SectionTitle>
      <RevealBox style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:48, alignItems:"start" }}>

        {/* Left — contact links */}
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <ContactLink icon="✉️" label="Email"    value="manthangajjar06@gmail.com"      href="mailto:manthangajjar06@gmail.com" />
          <ContactLink icon="📞" label="Phone"    value="+91 90160 42428"            href="tel:+919016042428" />
          <ContactLink icon="💼" label="LinkedIn" value="manthan-gajjar-0611mjg"     href="https://www.linkedin.com/in/manthan-gajjar-0611mjg" />
          <ContactLink icon="🐙" label="GitHub"   value="manthangajjar06"            href="https://github.com/manthangajjar06/" />
        </div>

        {/* Right — form */}
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>

          {/* Name */}
          <div>
            <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"0.68rem", color:COLORS.muted, letterSpacing:"0.08em", marginBottom:6 }}>YOUR NAME *</div>
            <input type="text" value={form.name} placeholder="John Doe"
              onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
              onFocus={focus} onBlur={blur} style={base} />
          </div>

          {/* Email */}
          <div>
            <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"0.68rem", color:COLORS.muted, letterSpacing:"0.08em", marginBottom:6 }}>EMAIL *</div>
            <input type="email" value={form.email} placeholder="john@example.com"
              onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
              onFocus={focus} onBlur={blur} style={base} />
          </div>

          {/* Message */}
          <div>
            <div style={{ fontFamily:"'DM Mono',monospace", fontSize:"0.68rem", color:COLORS.muted, letterSpacing:"0.08em", marginBottom:6 }}>MESSAGE *</div>
            <textarea value={form.message} placeholder="Hi Manthan, I'd love to connect about..."
              onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
              onFocus={focus} onBlur={blur}
              style={{ ...base, minHeight:130, resize:"none" }} />
          </div>

          {/* Hint */}
          {!isFilled && (
            <p style={{ fontFamily:"'DM Mono',monospace", fontSize:"0.68rem", color:COLORS.muted, marginTop:-6 }}>
              * Please fill in all fields to send a message.
            </p>
          )}

          {/* Submit */}
          <button onClick={handleSubmit} disabled={!isFilled || sent} style={{
            background: sent ? COLORS.accent3 : isFilled ? COLORS.accent : "#1a2535",
            color: isFilled || sent ? "#080c10" : COLORS.muted,
            border:"none", padding:"14px 32px", borderRadius:3,
            fontFamily:"'DM Mono',monospace", fontSize:"0.78rem", letterSpacing:"0.1em",
            cursor: isFilled && !sent ? "pointer" : "not-allowed",
            transition:"all 0.25s", alignSelf:"flex-start",
            opacity: isFilled ? 1 : 0.55,
            boxShadow: isFilled && !sent ? "0 0 24px rgba(0,229,255,0.2)" : "none",
          }}
            onMouseEnter={e => { if (isFilled && !sent) { e.target.style.boxShadow="0 0 32px rgba(0,229,255,0.4)"; e.target.style.transform="translateY(-2px)"; } }}
            onMouseLeave={e => { e.target.style.boxShadow = isFilled?"0 0 24px rgba(0,229,255,0.2)":"none"; e.target.style.transform="none"; }}
          >
            {sent ? "SENT ✓" : "SEND MESSAGE →"}
          </button>

        </div>
      </RevealBox>
    </section>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const ids = ["about","skills","projects","experience","contact"];
    const observers = ids.map(id => {
      const el = document.getElementById(id); if (!el) return null;
      const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActive(id); }, { threshold: 0.35 });
      obs.observe(el); return obs;
    });
    return () => observers.forEach(o => o?.disconnect());
  }, []);

  return (
    <div style={{ background:COLORS.bg, color:COLORS.text, fontFamily:"'Outfit',sans-serif", fontWeight:300 }}>
      <Cursor />
      <Navbar active={active} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <footer style={{ borderTop:`1px solid ${COLORS.border}`, padding:"28px 48px", textAlign:"center", fontFamily:"'DM Mono',monospace", fontSize:"0.7rem", color:COLORS.muted, letterSpacing:"0.08em" }}>
        <span style={{ color:COLORS.accent }}>©</span> 2025 Manthan Gajjar &nbsp;·&nbsp; Built with passion from Ahmedabad, India
      </footer>
    </div>
  );
}
