import { useState, useEffect, useRef } from "react";
import SchoolProjectsPage from "./SchoolProjectsPage.jsx";
import PubmatsPage from "./PubmatsPage.jsx";

// ─── Palette & tokens ────────────────────────────────────────────────────────
const LIGHT = {
  bg: "#F7F5F2",
  surface: "#FFFFFF",
  surfaceAlt: "#F0EDE8",
  border: "#E2DDD7",
  text: "#1A1714",
  textMuted: "#7A736C",
  accent: "#C4622D",
  accentSoft: "#F2E8E0",
  accentHover: "#A84E22",
};
const DARK = {
  bg: "#131110",
  surface: "#1E1B19",
  surfaceAlt: "#252220",
  border: "#332E2A",
  text: "#F0EDE8",
  textMuted: "#8A8078",
  accent: "#E07A45",
  accentSoft: "#2A1F18",
  accentHover: "#F08A55",
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const PROJECTS = [
    {
    id: "portfolio",
    title: "My Portfolio Website",
    subtitle: "Built from Scratch with React & Deployed on Vercel",
    desc: "Each project here represents a different facet of my design and development journey — from purely visual experiments to fully deployed web applications. They're all built with care, attention to detail, and a focus on creating engaging user experiences.",
    tags: ["Development", "Design", "UI/UX", "Vercel"],
    link: "#wix-placeholder",
    preview: null,
    accent: "#6B7A5E",
    accentBg: "#EFF2EB",
    accentBgDark: "#161A13",
  },
  {
    id: "thesis",
    title: "Thesis Website",
    subtitle: "Published & Deployed on Vercel",
    desc: "A real-world, fully deployed thesis project on Vercel. Combines research, design, and development — continuously improved to reflect current best practices in UI/UX and web engineering.",
    tags: ["Development", "Real-World", "UI/UX", "Vercel"],
    link: "https://thesis-tau-two.vercel.app/dashboard",
    preview: null,
    accent: "#8B6F5E",
    accentBg: "#F5EFEB",
    accentBgDark: "#201A16",
  },
  {
    id: "schoolprojects",
    title: "School Projects",
    subtitle: "School Projects — Built from Scratch usually..",
    desc: "A collection of technical projects developed during my Computer Engineering studies at De La Salle University, ranging from full-stack web applications to complex network simulations.",
    tags: ["Development", "Design", "UI/UX", "Localhost"],
    link: "#school-projects",
    preview: null,
    accent: "#C4622D",
    accentBg: "#F7EEE8",
    accentBgDark: "#201510",
  },
    {
    id: "wix",
    title: "Wix Website",
    subtitle: "Design-Focused Visual Project",
    desc: "A purely design-driven Wix site exploring layout composition, visual hierarchy, and aesthetic cohesion. Focused on crafting an engaging user experience through intentional use of space, color, and typography.",
    tags: ["Design", "UI/UX", "Visual"],
    link: "https://eq4gematmw.wixsite.com/group6",
    preview: null,
    accent: "#5E7A8B",
    accentBg: "#EBF0F5",
    accentBgDark: "#161A20",
  },
];

const SKILLS = [
  { name: "UI/UX Design", icon: "◈", desc: "User research, wireframing, prototyping, and visual design for intuitive digital experiences." },
  { name: "Frontend Development", icon: "⌦", desc: "HTML, CSS, JavaScript — crafting performant, accessible, and beautiful interfaces from scratch." },
  { name: "Web Design Tools", icon: "⊞", desc: "Wix, Vercel, Figma — spanning no-code platforms to full deployment pipelines." },
  { name: "ML Engineering", icon: "⋈", desc: "Machine learning fundamentals applied to real-world projects as part of Computer Engineering studies." },
];

// ─── Hooks ────────────────────────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// ─── Tiny Components ──────────────────────────────────────────────────────────
function Tag({ label, t }) {
  return (
    <span style={{
      fontSize: 10, fontWeight: 700, letterSpacing: "0.12em",
      textTransform: "uppercase", padding: "3px 10px", borderRadius: 100,
      border: `1px solid ${t.border}`, color: t.textMuted,
      fontFamily: "'DM Mono', monospace",
    }}>{label}</span>
  );
}

function NavLink({ href, children, t }) {
  return (
    <a href={href} style={{
      color: t.textMuted, textDecoration: "none", fontSize: 13,
      fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase",
      fontFamily: "'DM Mono', monospace",
      transition: "color 0.2s",
    }}
      onMouseEnter={e => e.target.style.color = t.accent}
      onMouseLeave={e => e.target.style.color = t.textMuted}
    >{children}</a>
  );
}

// ─── Main Portfolio ───────────────────────────────────────────────────────────
export default function Portfolio() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [route, setRoute] = useState(() => window.location.hash || "#home");
  const t = dark ? DARK : LIGHT;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const syncRoute = () => setRoute(window.location.hash || "#home");
    window.addEventListener("hashchange", syncRoute);
    return () => window.removeEventListener("hashchange", syncRoute);
  }, []);

  const scrollTo = (id) => {
    if (route !== "#home") {
      window.location.hash = "#home";
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 0);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  if (route === "#school-projects") {
    return (
      <SchoolProjectsPage
        t={t}
        dark={dark}
        setDark={setDark}
        onBack={() => {
          window.location.hash = "#home";
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    );
  }

  if (route === "#pubmats") {
    return (
      <PubmatsPage
        t={t}
        dark={dark}
        setDark={setDark}
        onBack={() => {
          window.location.hash = "#home";
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    );
  }

  return (
    <div style={{
      background: t.bg, color: t.text, minHeight: "100vh",
      fontFamily: "'Lora', Georgia, serif",
      transition: "background 0.4s, color 0.4s",
      width: "100%",
      textAlign: "left",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=DM+Mono:wght@300;400;500&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: ${t.bg}; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${t.accent}; border-radius: 2px; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideRight { from { width: 0; } to { width: 100%; } }
        .fade-up { animation: fadeUp 0.7s cubic-bezier(.22,1,.36,1) both; }
        .d1 { animation-delay: 0.1s; }
        .d2 { animation-delay: 0.25s; }
        .d3 { animation-delay: 0.4s; }
        .d4 { animation-delay: 0.55s; }
        .d5 { animation-delay: 0.7s; }
        .project-card { transition: transform 0.35s cubic-bezier(.22,1,.36,1), box-shadow 0.35s; }
        .project-card:hover { transform: translateY(-6px); }
        .skill-card { transition: background 0.25s, border-color 0.25s, transform 0.25s; }
        .skill-card:hover { transform: translateY(-3px); }
        .cta-btn { transition: background 0.22s, transform 0.18s, box-shadow 0.22s; }
        .cta-btn:hover { transform: translateY(-2px); }
        .link-hover { transition: opacity 0.2s, transform 0.2s; }
        .link-hover:hover { opacity: 0.7; transform: translateX(3px); }
        .section-shell {
          width: min(1100px, calc(100vw - 96px));
          margin: 0 auto;
        }
        .hero-shell {
          width: min(1100px, calc(100vw - 96px));
          margin: 0 auto;
          position: relative;
        }
        .hero-copy {
          width: min(800px, 100%);
        }
        .project-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 24px;
        }
        .project-header {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          align-items: start;
          gap: 16px;
          margin-bottom: 10px;
        }
        .project-copy {
          min-width: 0;
        }
        .project-title {
          text-wrap: balance;
        }
        .dark-mode-hint {
          position: absolute;
          top: 88px;
          right: 48px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          pointer-events: none;
          z-index: 2;
        }
        .dark-mode-hint-arrow {
          width: 24px;
          height: 24px;
          border-top: 1.5px solid ${t.accent};
          border-right: 1.5px solid ${t.accent};
          transform: translateX(70px) rotate(-45deg);
          opacity: 0.9;
        }
        .dark-mode-hint-text {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: ${t.textMuted};
          white-space: nowrap;
          transform: translateX(20px)
        }
        @media (max-width: 900px) {
          .section-shell {
            width: min(1100px, calc(100vw - 48px));
          }
          .hero-shell {
            width: min(1100px, calc(100vw - 48px));
          }
          .dark-mode-hint {
            right: 24px;
          }
        }
        @media (max-width: 720px) {
          .stack-on-mobile {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .dark-mode-hint {
            transform: scale(0.9);
            transform-origin: top right;
          }
        }
        @media (max-width: 640px) {
          .nav-links {
            gap: 18px !important;
            flex-wrap: wrap;
            justify-content: flex-end;
          }
          .dark-mode-hint {
            display: none;
          }
        }
      `}</style>

      {/* ── NAV ─────────────────────────────────────────────── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 32px",
        height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled ? (dark ? "rgba(19,17,16,0.92)" : "rgba(247,245,242,0.92)") : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? `1px solid ${t.border}` : "none",
        transition: "background 0.4s, border-color 0.4s",
      }}>
        <span style={{
          fontFamily: "'Playfair Display', serif", fontStyle: "italic",
          fontSize: 20, fontWeight: 700, color: t.accent, letterSpacing: "0.02em",
        }}>er.</span>

        {/* Desktop nav */}
        <div className="nav-links" style={{ display: "flex", gap: 36, alignItems: "center" }}>
          {["about", "work", "skills", "contact"].map(s => (
            <button key={s} onClick={() => scrollTo(s)} style={{
              background: "none", border: "none", cursor: "pointer",
              color: t.textMuted, fontSize: 12, fontWeight: 500,
              letterSpacing: "0.1em", textTransform: "uppercase",
              fontFamily: "'DM Mono', monospace",
              transition: "color 0.2s",
              padding: 0,
            }}
              onMouseEnter={e => e.target.style.color = t.accent}
              onMouseLeave={e => e.target.style.color = t.textMuted}
            >{s}</button>
          ))}
          <button onClick={() => setDark(d => !d)} style={{
            background: t.surfaceAlt, border: `1px solid ${t.border}`, color: "#C4622D",
            borderRadius: 100, width: 36, height: 36,
            cursor: "pointer", fontSize: 16,
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "background 0.25s",
          }}>{dark ? "☀" : "☾"}</button>
        </div>
      </nav>

      {/* ── HERO ────────────────────────────────────────────── */}
      <section style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        justifyContent: "center", padding: "120px 48px 80px",
        position: "relative", overflow: "hidden",
      }}>
        <div className="dark-mode-hint" aria-hidden="true">
          <div className="dark-mode-hint-arrow" />
          <div className="dark-mode-hint-text">Dark mode if you want</div>
        </div>

        {/* Background decoration */}
        <div style={{
          position: "absolute", top: "10%", right: "-5%",
          width: 500, height: 500, borderRadius: "50%",
          background: `radial-gradient(circle, ${t.accent}18 0%, transparent 70%)`,
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: "5%", left: "-8%",
          width: 400, height: 400, borderRadius: "50%",
          background: `radial-gradient(circle, ${t.accent}10 0%, transparent 70%)`,
          pointerEvents: "none",
        }} />

        <div className="hero-shell">
          <div className="hero-copy">
          <div className="fade-up d1" style={{
            fontFamily: "'DM Mono', monospace", fontSize: 12, fontWeight: 500,
            letterSpacing: "0.18em", textTransform: "uppercase",
            color: t.accent, marginBottom: 20,
          }}>
            Portfolio — 2026
          </div>

          <h1 className="fade-up d2" style={{
            fontFamily: "'Playfair Display', serif", fontWeight: 900,
            fontSize: "clamp(52px, 8vw, 96px)", lineHeight: 1.05,
            letterSpacing: "-0.02em", marginBottom: 12,
            color: t.text,
          }}>
            Eliza Rica
          </h1>

          <h2 className="fade-up d3" style={{
            fontFamily: "'Playfair Display', serif", fontStyle: "italic",
            fontWeight: 700, fontSize: "clamp(20px, 3vw, 32px)",
            color: t.accent, marginBottom: 28, letterSpacing: "-0.01em",
          }}>
            Web Designer · Fullstack Developer
          </h2>

          <p className="fade-up d4" style={{
            fontSize: 18, lineHeight: 1.75, color: t.textMuted,
            maxWidth: 520, marginBottom: 48, fontWeight: 400,
          }}>
            Designing interfaces that feel as good as they look.
          </p>

          <div className="fade-up d5" style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <button onClick={() => scrollTo("work")} className="cta-btn" style={{
              background: t.accent, color: "#fff", border: "none",
              padding: "14px 36px", borderRadius: 4, fontSize: 13,
              fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase",
              fontFamily: "'DM Mono', monospace", cursor: "pointer",
              boxShadow: `0 4px 24px ${t.accent}40`,
            }}>View My Work</button>
            <button onClick={() => scrollTo("contact")} className="cta-btn" style={{
              background: "transparent", color: t.text,
              border: `1px solid ${t.border}`,
              padding: "14px 36px", borderRadius: 4, fontSize: 13,
              fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase",
              fontFamily: "'DM Mono', monospace", cursor: "pointer",
            }}>Get in Touch</button>
          </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
          animation: "fadeIn 1s 1.2s both",
        }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: "0.15em", color: t.textMuted, textTransform: "uppercase" }}>scroll</span>
          <div style={{
            width: 1, height: 40, background: `linear-gradient(to bottom, ${t.accent}, transparent)`,
            animation: "fadeUp 1s 1.4s both",
          }} />
        </div>
      </section>

      {/* ── ABOUT ───────────────────────────────────────────── */}
      <About t={t} />

      {/* ── WORK ────────────────────────────────────────────── */}
      <Work t={t} dark={dark} />

      {/* ── SKILLS ──────────────────────────────────────────── */}
      <Skills t={t} />

      {/* ── CONTACT ─────────────────────────────────────────── */}
      <Contact t={t} />

      {/* ── FOOTER ──────────────────────────────────────────── */}
      <footer style={{
        borderTop: `1px solid ${t.border}`, padding: "28px 48px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        flexWrap: "wrap", gap: 12,
      }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: t.textMuted, letterSpacing: "0.08em" }}>
          © 2026 Eliza Rica — All rights reserved
        </span>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: t.textMuted, letterSpacing: "0.08em" }}>
          Deployed on Vercel
        </span>
      </footer>
    </div>
  );
}

// ─── About Section ────────────────────────────────────────────────────────────
function About({ t }) {
  const [ref, vis] = useInView();
  return (
    
    <section id="about" ref={ref} style={{
      padding: "120px 48px",
    }}>
      <div className="section-shell stack-on-mobile" style={{
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80,
        alignItems: "center",
        opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(30px)",
        transition: "opacity 0.8s, transform 0.8s",
      }}>
        {/* Left: label + heading */}
        <div>
          <div style={{
            fontFamily: "'DM Mono', monospace", fontSize: 11, fontWeight: 500,
            letterSpacing: "0.18em", textTransform: "uppercase",
            color: t.accent, marginBottom: 16,
          }}>01 — About</div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif", fontWeight: 900,
            fontSize: "clamp(36px, 5vw, 60px)", lineHeight: 1.1,
            letterSpacing: "-0.02em", color: t.text, marginBottom: 32,
          }}>
            Design-driven<br />
            <span style={{ fontStyle: "italic", color: t.accent }}>developer.</span>
          </h2>
          {/* Decorative rule */}
          <div style={{ width: 60, height: 2, background: t.accent, marginBottom: 32 }} />
          <p style={{ fontSize: 16, lineHeight: 1.8, color: t.textMuted, marginBottom: 20 }}>
            I'm a Computer Engineering student with a deep passion for the intersection of aesthetics and technology. While my studies ground me in systems and logic, my heart lives in the space where design meets the web.
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.8, color: t.textMuted }}>
            I care about the details — the way a hover state feels, how whitespace breathes, the moment a layout just <em>clicks</em>. My work spans UI/UX design, frontend development, and everything in between.
          </p>
        </div>

        {/* Right: stat cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {[
            { num: "10+", label: "Projects Shipped", sub: "from Academics to Production" },
            { num: "4+", label: "Years Designing", sub: "UI/UX & publications" },
            { num: "∞", label: "Iterations Made", sub: "because good is never done" },
          ].map(({ num, label, sub }) => (
            <div key={label} style={{
              padding: "24px 28px",
              border: `1px solid ${t.border}`,
              borderRadius: 8,
              background: t.surface,
              display: "flex", alignItems: "center", gap: 24,
            }}>
              <span style={{
                fontFamily: "'Playfair Display', serif", fontWeight: 900,
                fontSize: 40, color: t.accent, lineHeight: 1, minWidth: 64,
              }}>{num}</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: 15, color: t.text, marginBottom: 2 }}>{label}</div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: t.textMuted, letterSpacing: "0.08em" }}>{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Work Section ─────────────────────────────────────────────────────────────
function Work({ t, dark }) {
  const [ref, vis] = useInView(0.05);
  return (
    <section id="work" ref={ref} style={{
      padding: "120px 48px",
      background: t.surfaceAlt,
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{
          opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(24px)",
          transition: "opacity 0.7s, transform 0.7s",
          marginBottom: 72,
        }}>
          <div style={{
            fontFamily: "'DM Mono', monospace", fontSize: 11,
            letterSpacing: "0.18em", textTransform: "uppercase",
            color: t.accent, marginBottom: 16,
            textAlign: "center",
          }}>02 — Selected Work</div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif", fontWeight: 900,
            fontSize: "clamp(32px, 4.5vw, 56px)", lineHeight: 1.1,
            letterSpacing: "-0.02em", color: t.text,
            textAlign: "center",
          }}>
            Things I've<br />
            <span style={{ fontStyle: "italic", color: t.accent, marginBottom: 16, display: "inline-block" }}>
  built & designed.
</span>
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.8, color: t.textMuted, marginBottom: 20, textAlign: "center", }}>
            This very website you're on right now actually! <br /> It's a living portfolio project that I continuously update and refine as I grow.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(480px, 1fr))",
          gap: 24,
        }}>
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} project={p} t={t} dark={dark} delay={i * 0.12} vis={vis} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project: p, t, dark, delay, vis }) {
  const [hovered, setHovered] = useState(false);
  const accentBg = dark ? p.accentBgDark : p.accentBg;
  const isInternalProject = p.link === "#school-projects" || p.link === "#pubmats";

  return (
    <a
      href={p.link}
      className="project-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={(e) => {
        if (isInternalProject) {
          e.preventDefault();
          window.location.hash = p.link;
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }}
      style={{
        display: "block", textDecoration: "none",
        background: t.surface,
        border: `1px solid ${hovered ? p.accent : t.border}`,
        borderRadius: 12,
        overflow: "hidden",
        boxShadow: hovered ? `0 20px 60px ${p.accent}22` : `0 2px 12px ${t.text}08`,
        opacity: vis ? 1 : 0,
        transform: vis ? "none" : "translateY(32px)",
        transition: `opacity 0.6s ${delay}s, transform 0.6s ${delay}s, border-color 0.3s, box-shadow 0.35s`,
      }}
    >
      {/* Preview area */}
      <div style={{
        height: 220, background: accentBg,
        display: "flex", alignItems: "center", justifyContent: "center",
        borderBottom: `1px solid ${t.border}`,
        position: "relative", overflow: "hidden",
        transition: "background 0.3s",
      }}>
        {/* Decorative pattern */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `radial-gradient(circle at 30% 40%, ${p.accent}20 0%, transparent 50%), radial-gradient(circle at 70% 70%, ${p.accent}12 0%, transparent 50%)`,
        }} />
        <div style={{
          width: 80, height: 80, borderRadius: "50%",
          border: `2px solid ${p.accent}40`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 32, color: p.accent, position: "relative",
          background: `${p.accent}12`,
        }}>
          {p.id === "portfolio" ? "✎" : p.id === "wix" ? "◈" : p.id === "schoolprojects" ? "⌦" : p.id === "thesis" ? "⊞" : "◉"}
        </div>

        {/* Placeholder label */}
        <div style={{
          position: "absolute", bottom: 12, right: 14,
          fontFamily: "'DM Mono', monospace", fontSize: 10,
          letterSpacing: "0.1em", color: p.accent,
          background: `${p.accent}18`, padding: "4px 10px", borderRadius: 100,
          textTransform: "uppercase",
        }}>
          Click me
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "28px 28px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
          <div>
            <h3 style={{
              fontFamily: "'Playfair Display', serif", fontWeight: 700,
              fontSize: 22, color: t.text, marginBottom: 4, letterSpacing: "-0.01em",
            }}>{p.title}</h3>
            <div style={{
              fontFamily: "'DM Mono', monospace", fontSize: 11,
              color: p.accent, letterSpacing: "0.1em", textTransform: "uppercase",
            }}>{p.subtitle}</div>
          </div>
          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            border: `1px solid ${t.border}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, color: hovered ? p.accent : t.textMuted,
            transition: "color 0.2s, transform 0.25s, border-color 0.2s",
            transform: hovered ? "rotate(45deg)" : "none",
            borderColor: hovered ? p.accent : t.border,
          }}>↗</div>
        </div>

        <p style={{ fontSize: 14, lineHeight: 1.75, color: t.textMuted, marginBottom: 20 }}>
          {p.desc}
        </p>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {p.tags.map(tag => (
            <span key={tag} style={{
              fontSize: 10, fontFamily: "'DM Mono', monospace",
              fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase",
              padding: "4px 10px", borderRadius: 100,
              background: accentBg, color: p.accent,
              border: `1px solid ${p.accent}30`,
            }}>{tag}</span>
          ))}
        </div>
      </div>
    </a>
  );
}

// ─── Skills Section ───────────────────────────────────────────────────────────
function Skills({ t }) {
  const [ref, vis] = useInView();
  return (
    <section id="skills" ref={ref} style={{ padding: "120px 48px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{
          opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(24px)",
          transition: "opacity 0.7s, transform 0.7s",
          marginBottom: 72,
        }}>
          <div style={{
            fontFamily: "'DM Mono', monospace", fontSize: 11,
            letterSpacing: "0.18em", textTransform: "uppercase",
            color: t.accent, marginBottom: 16,
            textAlign: "center",
          }}>03 — Skills</div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif", fontWeight: 900,
            fontSize: "clamp(32px, 4.5vw, 56px)", lineHeight: 1.1,
            letterSpacing: "-0.02em", color: t.text,
            textAlign: "center",
          }}>
            What I<br />
            <span style={{ fontStyle: "italic", color: t.accent }}>bring to the table.</span>
          </h2>
          
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 20,
        }}>
          {SKILLS.map((s, i) => (
            <div key={s.name} className="skill-card" style={{
              padding: "32px 28px",
              border: `1px solid ${t.border}`,
              borderRadius: 10,
              background: t.surface,
              opacity: vis ? 1 : 0,
              transform: vis ? "none" : "translateY(24px)",
              transition: `opacity 0.6s ${i * 0.1}s, transform 0.6s ${i * 0.1}s`,
            }}>
              <div style={{
                fontFamily: "'DM Mono', monospace", fontSize: 28,
                color: t.accent, marginBottom: 20, lineHeight: 1,
              }}>{s.icon}</div>
              <h3 style={{
                fontFamily: "'Lora', serif", fontWeight: 600,
                fontSize: 17, color: t.text, marginBottom: 10,
              }}>{s.name}</h3>
              <p style={{ fontSize: 14, lineHeight: 1.7, color: t.textMuted }}>{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Tool badges */}
        <div style={{
          marginTop: 56,
          display: "flex", flexWrap: "wrap", gap: 12,
          opacity: vis ? 1 : 0, transition: "opacity 0.8s 0.5s",
        }}>
          {["HTML", "CSS", "JavaScript", "React", "Wix", "Figma", "Vercel", "Python", "Git"].map(tool => (
            <span key={tool} style={{
              fontFamily: "'DM Mono', monospace", fontSize: 12,
              color: t.textMuted, padding: "8px 18px",
              border: `1px solid ${t.border}`, borderRadius: 100,
              letterSpacing: "0.06em",
              background: t.surface,
            }}>{tool}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────────────
function Contact({ t }) {
  const [ref, vis] = useInView();
  return (
    <section id="contact" ref={ref} style={{
      padding: "120px 48px",
      background: t.surfaceAlt,
      borderTop: `1px solid ${t.border}`,
    }}>
      <div style={{
        maxWidth: 700, margin: "0 auto", textAlign: "center",
        opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(28px)",
        transition: "opacity 0.8s, transform 0.8s",
      }}>
        <div style={{
          fontFamily: "'DM Mono', monospace", fontSize: 11,
          letterSpacing: "0.18em", textTransform: "uppercase",
          color: t.accent, marginBottom: 20,
        }}>04 — Contact</div>
        <h2 style={{
          fontFamily: "'Playfair Display', serif", fontWeight: 900,
          fontSize: "clamp(36px, 5vw, 64px)", lineHeight: 1.1,
          letterSpacing: "-0.02em", color: t.text, marginBottom: 20,
        }}>
          Let's make<br />
          <span style={{ fontStyle: "italic", color: t.accent }}>something great.</span>
        </h2>
        <p style={{
          fontSize: 16, lineHeight: 1.8, color: t.textMuted, marginBottom: 52,
        }}>
          Whether it's a collaboration, a question, or just a hello — I'd love to hear from you.
        </p>

        {/* Email */}
        <a href="mailto:eliza_delarosa@dlsu.edu.ph" style={{
          display: "inline-flex", alignItems: "center", gap: 12,
          fontFamily: "'DM Mono', monospace", fontSize: 16,
          color: t.accent, textDecoration: "none",
          borderBottom: `1px solid ${t.accent}40`,
          paddingBottom: 4, marginBottom: 48,
          transition: "opacity 0.2s",
        }}
          onMouseEnter={e => e.currentTarget.style.opacity = "0.7"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >
          eliza_delarosa@dlsu.edu.ph ↗
        </a>

        {/* Social links */}
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { label: "GitHub", href: "https://github.com/aeilzmabel" },
          ].map(({ label, href }) => (
            <a key={label} href={href} className="link-hover" style={{
              fontFamily: "'DM Mono', monospace", fontSize: 12,
              letterSpacing: "0.1em", textTransform: "uppercase",
              color: t.textMuted, textDecoration: "none",
              padding: "10px 24px",
              border: `1px solid ${t.border}`,
              borderRadius: 100,
              background: t.surface,
              display: "inline-block",
            }}>{label}</a>
          ))}
        </div>
      </div>
    </section>
  );
}
