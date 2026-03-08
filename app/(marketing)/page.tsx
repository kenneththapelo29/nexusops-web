"use client"
import { useEffect, useRef, useState } from "react"

const FEATURES = [
  { icon: "⚡", title: "Instant Lead Scoring", desc: "GPT-4o scores every inbound lead in under 2 seconds. Hot, warm, or cold — your team always knows where to focus." },
  { icon: "🔗", title: "GoHighLevel Native", desc: "Bi-directional sync with GHL. Contacts, pipelines, and SMS triggers all flow automatically without manual entry." },
  { icon: "🤖", title: "n8n Automation Engine", desc: "Pre-built workflows handle follow-up sequences, appointment reminders, and re-engagement — all self-hosted." },
  { icon: "📊", title: "Revenue Intelligence", desc: "Pipeline health, conversion rates, and workflow performance in a single live dashboard built for agency scale." },
  { icon: "🔒", title: "Self-Hosted & Private", desc: "Your client data never leaves your infrastructure. Deploy on any VPS in minutes with Docker Compose." },
  { icon: "⚙️", title: "Zero-Touch Operations", desc: "Set routing rules once. NexusOps handles triage, assignment, and follow-up while your team closes deals." },
]

const STEPS = [
  { number: "01", title: "Connect GoHighLevel", desc: "Point your GHL webhook at NexusOps. Every new contact triggers the pipeline instantly." },
  { number: "02", title: "AI Scores & Routes", desc: "GPT-4o analyses each lead and assigns a score. High-value leads get priority routing in under 2 seconds." },
  { number: "03", title: "n8n Executes Workflows", desc: "Automated sequences fire based on score tier — SMS, email, task assignment, or CRM stage updates." },
  { number: "04", title: "Monitor & Optimise", desc: "Your dashboard shows pipeline health, AI accuracy, and workflow performance across all client accounts." },
]

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const navClass = scrolled ? "nav scrolled" : "nav"

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#fafaf9", color: "#1a1a18", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600&family=DM+Serif+Display:ital@0;1&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; padding: 0 48px; height: 64px; display: flex; align-items: center; justify-content: space-between; transition: all 0.3s ease; }
        .nav.scrolled { background: rgba(250,250,249,0.92); backdrop-filter: blur(12px); border-bottom: 1px solid #e8e6e1; }
        .nav-logo { font-family: "DM Serif Display", serif; font-size: 20px; color: #1a1a18; letter-spacing: -0.02em; }
        .nav-links { display: flex; align-items: center; gap: 36px; }
        .nav-link { font-size: 14px; color: #6b6960; text-decoration: none; transition: color 0.2s; }
        .nav-link:hover { color: #1a1a18; }
        .nav-cta { font-size: 13px; font-weight: 500; background: #1a1a18; color: #fafaf9; padding: 9px 20px; border-radius: 6px; text-decoration: none; transition: opacity 0.2s; }
        .nav-cta:hover { opacity: 0.82; }
        .hero { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 120px 24px 80px; position: relative; overflow: hidden; }
        .hero-bg { position: absolute; inset: 0; z-index: 0; background: radial-gradient(ellipse 80% 50% at 50% -10%, rgba(212,198,169,0.22) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 60%, rgba(180,200,180,0.10) 0%, transparent 60%); }
        .hero-badge { display: inline-flex; align-items: center; gap: 8px; background: #fff; border: 1px solid #e8e6e1; padding: 6px 14px; border-radius: 100px; font-size: 12px; font-weight: 500; color: #6b6960; letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 32px; position: relative; z-index: 1; box-shadow: 0 1px 3px rgba(0,0,0,0.06); }
        .hero-badge-dot { width: 6px; height: 6px; border-radius: 50%; background: #4ade80; animation: pulse-green 2s ease-in-out infinite; }
        @keyframes pulse-green { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.6; transform: scale(0.8); } }
        .hero-title { font-family: "DM Serif Display", serif; font-size: clamp(42px, 7vw, 80px); line-height: 1.05; letter-spacing: -0.03em; color: #1a1a18; max-width: 820px; margin-bottom: 24px; position: relative; z-index: 1; }
        .hero-title em { font-style: italic; color: #8b7355; }
        .hero-sub { font-size: clamp(16px, 2vw, 19px); font-weight: 300; color: #6b6960; max-width: 520px; line-height: 1.65; margin-bottom: 44px; position: relative; z-index: 1; }
        .hero-actions { display: flex; align-items: center; gap: 16px; position: relative; z-index: 1; }
        .btn-primary { background: #1a1a18; color: #fafaf9; padding: 14px 28px; border-radius: 8px; font-size: 15px; font-weight: 500; text-decoration: none; transition: opacity 0.2s, transform 0.2s; display: inline-flex; align-items: center; gap: 8px; }
        .btn-primary:hover { opacity: 0.84; transform: translateY(-1px); }
        .btn-secondary { color: #6b6960; font-size: 14px; text-decoration: none; display: inline-flex; align-items: center; gap: 6px; transition: color 0.2s; }
        .btn-secondary:hover { color: #1a1a18; }
        .hero-stats { display: flex; align-items: center; gap: 48px; margin-top: 72px; padding-top: 48px; border-top: 1px solid #e8e6e1; position: relative; z-index: 1; }
        .stat-item { text-align: center; }
        .stat-value { font-family: "DM Serif Display", serif; font-size: 32px; letter-spacing: -0.03em; color: #1a1a18; display: block; }
        .stat-label { font-size: 12px; color: #9b9890; letter-spacing: 0.04em; margin-top: 4px; }
        .stat-divider { width: 1px; height: 40px; background: #e8e6e1; }
        .section { padding: 100px 48px; max-width: 1160px; margin: 0 auto; }
        .section-label { font-size: 11px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: #9b9890; margin-bottom: 16px; }
        .section-title { font-family: "DM Serif Display", serif; font-size: clamp(32px, 4vw, 48px); letter-spacing: -0.025em; line-height: 1.1; color: #1a1a18; max-width: 560px; margin-bottom: 64px; }
        .section-title em { font-style: italic; color: #8b7355; }
        .features-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: #e8e6e1; border: 1px solid #e8e6e1; border-radius: 12px; overflow: hidden; }
        .feature-card { background: #fafaf9; padding: 36px 32px; transition: background 0.2s; }
        .feature-card:hover { background: #fff; }
        .feature-icon { font-size: 22px; margin-bottom: 16px; display: block; }
        .feature-title { font-size: 15px; font-weight: 600; color: #1a1a18; margin-bottom: 10px; letter-spacing: -0.01em; }
        .feature-desc { font-size: 14px; font-weight: 300; color: #6b6960; line-height: 1.65; }
        .steps-container { display: flex; flex-direction: column; }
        .step-row { display: grid; grid-template-columns: 120px 1fr; gap: 40px; align-items: start; padding: 36px 0; border-bottom: 1px solid #e8e6e1; }
        .step-row:first-child { border-top: 1px solid #e8e6e1; }
        .step-number { font-family: "DM Serif Display", serif; font-size: 48px; letter-spacing: -0.04em; color: #e8e6e1; line-height: 1; padding-top: 4px; }
        .step-title { font-size: 17px; font-weight: 500; color: #1a1a18; margin-bottom: 8px; letter-spacing: -0.01em; }
        .step-desc { font-size: 14px; font-weight: 300; color: #6b6960; line-height: 1.65; max-width: 480px; }
        .cta-section { margin: 0 48px 100px; background: #1a1a18; border-radius: 16px; padding: 80px 64px; display: flex; align-items: center; justify-content: space-between; gap: 48px; }
        .cta-title { font-family: "DM Serif Display", serif; font-size: clamp(28px, 3.5vw, 44px); letter-spacing: -0.025em; line-height: 1.1; color: #fafaf9; max-width: 460px; }
        .cta-title em { font-style: italic; color: #c4a96d; }
        .cta-right { flex-shrink: 0; text-align: right; }
        .cta-sub { font-size: 14px; font-weight: 300; color: #9b9890; margin-top: 16px; line-height: 1.6; }
        .btn-light { background: #fafaf9; color: #1a1a18; padding: 14px 28px; border-radius: 8px; font-size: 15px; font-weight: 500; text-decoration: none; display: inline-block; transition: opacity 0.2s, transform 0.2s; }
        .btn-light:hover { opacity: 0.88; transform: translateY(-1px); }
        .footer { border-top: 1px solid #e8e6e1; padding: 32px 48px; display: flex; align-items: center; justify-content: space-between; }
        .footer-logo { font-family: "DM Serif Display", serif; font-size: 16px; color: #1a1a18; }
        .footer-copy { font-size: 13px; color: #9b9890; }
        @media (max-width: 768px) {
          .nav { padding: 0 24px; } .nav-links { display: none; }
          .hero-stats { gap: 24px; flex-wrap: wrap; justify-content: center; }
          .section { padding: 64px 24px; } .features-grid { grid-template-columns: 1fr; }
          .cta-section { flex-direction: column; margin: 0 24px 64px; padding: 48px 32px; text-align: center; }
          .cta-right { text-align: center; } .footer { flex-direction: column; gap: 12px; text-align: center; padding: 24px; }
          .step-row { grid-template-columns: 72px 1fr; gap: 24px; } .step-number { font-size: 36px; }
        }
      `}</style>
      <nav className={navClass}>
        <span className="nav-logo">NexusOps</span>
        <div className="nav-links">
          <a href="#features" className="nav-link">Features</a>
          <a href="#how-it-works" className="nav-link">How it works</a>
          <a href="/auth/signin" className="nav-link">Sign in</a>
          <a href="/auth/signup" className="nav-cta">Get started →</a>
        </div>
      </nav>
      <section className="hero" ref={heroRef}>
        <div className="hero-bg" />
        <div className="hero-badge"><span className="hero-badge-dot" />Built for agency scale</div>
        <h1 className="hero-title">Revenue ops that runs<br /><em>while you sleep</em></h1>
        <p className="hero-sub">NexusOps connects GoHighLevel with AI-powered lead scoring and n8n automation — so your agency converts more, follows up faster, and never drops a lead.</p>
        <div className="hero-actions">
          <a href="/auth/signup" className="btn-primary">Start free trial →</a>
          <a href="#how-it-works" className="btn-secondary">See how it works ↓</a>
        </div>
        <div className="hero-stats">
          <div className="stat-item"><span className="stat-value">&lt;2s</span><span className="stat-label">Lead scoring time</span></div>
          <div className="stat-divider" />
          <div className="stat-item"><span className="stat-value">100%</span><span className="stat-label">Self-hosted & private</span></div>
          <div className="stat-divider" />
          <div className="stat-item"><span className="stat-value">GHL</span><span className="stat-label">Native integration</span></div>
          <div className="stat-divider" />
          <div className="stat-item"><span className="stat-value">24/7</span><span className="stat-label">Automated follow-up</span></div>
        </div>
      </section>
      <section id="features" className="section">
        <p className="section-label">Features</p>
        <h2 className="section-title">Everything your agency needs to <em>close faster</em></h2>
        <div className="features-grid">
          {FEATURES.map((f) => (
            <div key={f.title} className="feature-card">
              <span className="feature-icon">{f.icon}</span>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="how-it-works" className="section" style={{ paddingTop: 0 }}>
        <p className="section-label">How it works</p>
        <h2 className="section-title">From contact to <em>closed deal</em> — automatically</h2>
        <div className="steps-container">
          {STEPS.map((s) => (
            <div key={s.number} className="step-row">
              <span className="step-number">{s.number}</span>
              <div><h3 className="step-title">{s.title}</h3><p className="step-desc">{s.desc}</p></div>
            </div>
          ))}
        </div>
      </section>
      <div className="cta-section">
        <h2 className="cta-title">Ready to put your revenue ops on <em>autopilot?</em></h2>
        <div className="cta-right">
          <a href="/auth/signup" className="btn-light">Get started free →</a>
          <p className="cta-sub">No credit card required.<br />Deploy in under 10 minutes.</p>
        </div>
      </div>
      <footer className="footer">
        <span className="footer-logo">NexusOps</span>
        <span className="footer-copy">© 2026 NexusOps. All rights reserved.</span>
      </footer>
    </div>
  )
}
