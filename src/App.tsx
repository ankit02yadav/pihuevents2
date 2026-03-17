import { useState, useEffect, useRef } from "react";

export default function PihuEvents() {
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [hoveredService, setHoveredService] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const petals: { x: number; y: number; r: number; speed: number; drift: number; angle: number; opacity: number; hue: number }[] = Array.from({ length: 28 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      r: 3 + Math.random() * 5, speed: 0.4 + Math.random() * 0.8,
      drift: (Math.random() - 0.5) * 0.5, angle: Math.random() * Math.PI * 2,
      opacity: 0.15 + Math.random() * 0.3, hue: 340 + Math.random() * 30,
    }));
    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      petals.forEach(p => {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle);
        ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 1.6, 0, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 70%, 75%, ${p.opacity})`; ctx.fill(); ctx.restore();
        p.y += p.speed; p.x += p.drift; p.angle += 0.01;
        if (p.y > canvas.height + 10) { p.y = -10; p.x = Math.random() * canvas.width; }
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const services = [
    { icon: "🌸", title: "Floral Design", desc: "Bespoke floral installations — arches, centrepieces, walls of bloom — sourced fresh and arranged with artistic precision for your event." },
    { icon: "🍽️", title: "Elite Catering", desc: "From lavish buffets to plated fine-dining, our culinary team curates menus that delight hundreds of palates with impeccable presentation." },
    { icon: "✨", title: "Event Décor", desc: "Draping, lighting, stage design, backdrops and table styling — we sculpt atmospheres that feel nothing short of cinematic." },
    { icon: "🎊", title: "Party Planning", desc: "Birthdays, anniversaries, engagements, corporate galas — fully managed from concept to last guest, at your chosen venue." },
    { icon: "🎭", title: "Theme Events", desc: "Bollywood nights, royal courts, garden soirées — our team builds immersive themed worlds around your celebration." },
    { icon: "💐", title: "Mandap & Stage", desc: "Sacred mandap setups and grand stage designs dressed in fresh flowers, silk, and soft light for the most meaningful moments." },
  ];

  const faqs = [
    { q: "How do I get a price quote?", a: "Call or WhatsApp us at +91 9729377447. Tell us your event type, date, venue size, and approximate guest count — we'll prepare a detailed proposal tailored to you." },
    { q: "Do you set up at our location?", a: "Absolutely. We come to your home, banquet hall, garden or any venue. We bring all decoration, florals, and catering equipment ourselves." },
    { q: "Is there a minimum guest requirement?", a: "Not at all — we handle intimate gatherings of 20 to grand celebrations of 1000+. Pricing scales with your needs." },
    { q: "How early should we book?", a: "We recommend 3–6 weeks in advance. For wedding season (Oct–Feb) bookings, earlier is better to secure your preferred date." },
  ];

  return (
    <div style={{ background: "#07080F", minHeight: "100vh", fontFamily: "'Playfair Display', 'Georgia', serif", color: "#E8DDD0", overflowX: "hidden", position: "relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,900;1,400;1,600&family=Montserrat:wght@300;400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #07080F; }
        ::-webkit-scrollbar-thumb { background: linear-gradient(#7B3F5E, #C4788A); border-radius: 3px; }

        @keyframes shimmer-rose {
          0% { background-position: -300% center; }
          100% { background-position: 300% center; }
        }
        @keyframes float-gentle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(32px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes rotate-ring {
          from { transform: translate(-50%,-50%) rotate(0deg); }
          to { transform: translate(-50%,-50%) rotate(360deg); }
        }
        @keyframes pulse-ring {
          0%, 100% { opacity: 0.06; transform: translate(-50%,-50%) scale(1); }
          50% { opacity: 0.13; transform: translate(-50%,-50%) scale(1.04); }
        }
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes border-glow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(196,120,138,0), 0 8px 32px rgba(0,0,0,0.5); }
          50% { box-shadow: 0 0 28px 2px rgba(196,120,138,0.14), 0 8px 32px rgba(0,0,0,0.5); }
        }

        .rose-text {
          background: linear-gradient(120deg, #7B3F5E 0%, #C4788A 25%, #F0C0CC 50%, #C4788A 75%, #7B3F5E 100%);
          background-size: 300% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer-rose 5s linear infinite;
        }
        .metal-surface {
          background: linear-gradient(145deg, rgba(30,20,30,0.95) 0%, rgba(20,14,22,0.98) 30%, rgba(35,22,32,0.95) 60%, rgba(18,12,20,0.98) 100%);
          border: 1px solid rgba(196,120,138,0.18);
          box-shadow: inset 0 1px 0 rgba(232,164,180,0.12), inset 0 -1px 0 rgba(100,40,70,0.4), inset 1px 0 0 rgba(196,120,138,0.06), 0 8px 32px rgba(0,0,0,0.5), 0 2px 8px rgba(0,0,0,0.3);
        }
        .glass-rose {
          background: rgba(196,120,138,0.04);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(196,120,138,0.14);
          transition: all 0.45s cubic-bezier(0.23,1,0.32,1);
        }
        .glass-rose:hover {
          background: rgba(196,120,138,0.08);
          border-color: rgba(196,120,138,0.38);
          transform: translateY(-5px);
          box-shadow: 0 24px 64px rgba(123,63,94,0.2), 0 0 0 1px rgba(196,120,138,0.1);
        }
        .cta-btn {
          background: linear-gradient(135deg, #6B2545 0%, #A05570 30%, #C4788A 50%, #A05570 70%, #6B2545 100%);
          background-size: 200% auto;
          color: #F5E6EC;
          font-family: 'Montserrat', sans-serif;
          font-weight: 600;
          letter-spacing: 2.5px;
          font-size: 11px;
          text-transform: uppercase;
          border: none;
          cursor: pointer;
          transition: all 0.4s ease;
          animation: shimmer-rose 4s linear infinite;
          position: relative;
          overflow: hidden;
        }
        .cta-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 36px rgba(196,120,138,0.4), 0 0 0 1px rgba(196,120,138,0.3); }
        .nav-item {
          font-family: 'Montserrat', sans-serif;
          font-size: 10.5px; font-weight: 500;
          letter-spacing: 2.5px; text-transform: uppercase;
          color: rgba(200,186,168,0.7);
          cursor: pointer; position: relative; padding: 4px 0;
          transition: color 0.3s;
        }
        .nav-item::after {
          content: ''; position: absolute; bottom: 0; left: 50%; transform: translateX(-50%);
          width: 0; height: 1px;
          background: linear-gradient(90deg, transparent, #C4788A, transparent);
          transition: width 0.35s;
        }
        .nav-item:hover { color: #E8A4B4; }
        .nav-item:hover::after { width: 100%; }
        .section-tag { font-family: 'Montserrat', sans-serif; font-size: 9.5px; font-weight: 600; letter-spacing: 5px; text-transform: uppercase; color: rgba(196,120,138,0.65); }
        .ornament-line { display: flex; align-items: center; gap: 14px; }
        .ornament-line::before, .ornament-line::after { content: ''; flex: 1; height: 1px; background: linear-gradient(90deg, transparent, rgba(196,120,138,0.4), transparent); }
        .corner-tl { position: absolute; top: 14px; left: 14px; width: 18px; height: 18px; border-top: 1px solid rgba(196,120,138,0.3); border-left: 1px solid rgba(196,120,138,0.3); }
        .corner-tr { position: absolute; top: 14px; right: 14px; width: 18px; height: 18px; border-top: 1px solid rgba(196,120,138,0.3); border-right: 1px solid rgba(196,120,138,0.3); }
        .corner-bl { position: absolute; bottom: 14px; left: 14px; width: 18px; height: 18px; border-bottom: 1px solid rgba(196,120,138,0.3); border-left: 1px solid rgba(196,120,138,0.3); }
        .corner-br { position: absolute; bottom: 14px; right: 14px; width: 18px; height: 18px; border-bottom: 1px solid rgba(196,120,138,0.3); border-right: 1px solid rgba(196,120,138,0.3); }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .about-grid { grid-template-columns: 1fr !important; }
          .footer-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .gallery-grid { grid-template-rows: auto !important; }
        }
      `}</style>

      <canvas ref={canvasRef} style={{ position: "fixed", top: 0, left: 0, pointerEvents: "none", zIndex: 1, opacity: 0.6 }} />
      <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", background: "radial-gradient(ellipse 80% 60% at 15% 20%, rgba(123,63,94,0.12) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 85% 80%, rgba(196,120,138,0.08) 0%, transparent 55%)" }} />

      {/* NAVBAR */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        padding: scrolled ? "14px 48px" : "24px 48px",
        background: scrolled ? "rgba(7,8,15,0.92)" : "linear-gradient(180deg, rgba(7,8,15,0.75) 0%, transparent 100%)",
        backdropFilter: scrolled ? "blur(28px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(196,120,138,0.12)" : "none",
        transition: "all 0.45s cubic-bezier(0.23,1,0.32,1)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        boxShadow: scrolled ? "0 4px 40px rgba(0,0,0,0.4)" : "none",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 13, cursor: "pointer" }} onClick={() => scrollTo("hero")}>
          <div style={{ width: 44, height: 44, borderRadius: "50%", background: "radial-gradient(ellipse at 35% 25%, #3a1828, #0d0810)", border: "1px solid rgba(196,120,138,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, boxShadow: "inset 0 1px 0 rgba(232,164,180,0.25), 0 0 18px rgba(196,120,138,0.12)", animation: "border-glow 3s ease-in-out infinite" }}>🌸</div>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 20, letterSpacing: 1, lineHeight: 1 }} className="rose-text">Pihu Events</div>
            <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 8, letterSpacing: 4, color: "rgba(196,120,138,0.5)", marginTop: 3, textTransform: "uppercase" }}>Luxury Celebrations</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 38, alignItems: "center" }} className="desktop-nav">
          {[["hero","Home"],["services","Services"],["gallery","Gallery"],["about","About"],["contact","Contact"]].map(([id,label]) => (
            <span key={id} className="nav-item" onClick={() => scrollTo(id)}>{label}</span>
          ))}
        </div>
        <button className="cta-btn" style={{ padding: "11px 28px", borderRadius: 2 }} onClick={() => scrollTo("contact")}>Book Now</button>
      </nav>

      {/* HERO */}
      <section id="hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", paddingTop: 100 }}>
        {[700, 900, 1100].map((size, i) => (
          <div key={i} style={{ position: "absolute", width: size, height: size, borderRadius: "50%", border: `1px solid rgba(196,120,138,${0.06 - i * 0.015})`, top: "50%", left: "50%", animation: i % 2 === 0 ? `rotate-ring ${30 + i * 10}s linear infinite` : `pulse-ring ${4 + i}s ease-in-out infinite`, pointerEvents: "none" }} />
        ))}
        <div style={{ position: "absolute", width: "140%", height: 1, background: "linear-gradient(90deg, transparent, rgba(196,120,138,0.08), rgba(196,120,138,0.15), rgba(196,120,138,0.08), transparent)", transform: "rotate(-8deg)", top: "38%", left: "-20%", pointerEvents: "none" }} />
        <div style={{ textAlign: "center", zIndex: 10, padding: "0 40px", animation: "fade-up 1.2s cubic-bezier(0.23,1,0.32,1) forwards" }}>
          <div className="section-tag" style={{ marginBottom: 28 }}>✦ &nbsp; Premium Event Planning &nbsp; ✦</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900, fontSize: "clamp(56px, 11vw, 130px)", lineHeight: 0.9, letterSpacing: -2, marginBottom: 6 }} className="rose-text">Pihu</h1>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontStyle: "italic", fontSize: "clamp(22px, 4vw, 46px)", color: "rgba(200,186,168,0.55)", letterSpacing: 14, marginBottom: 40 }}>Events</h2>
          <div className="ornament-line" style={{ maxWidth: 360, margin: "0 auto 40px" }}><span style={{ color: "rgba(196,120,138,0.6)", fontSize: 14 }}>❋</span></div>
          <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontSize: "clamp(15px, 2vw, 20px)", color: "rgba(200,186,168,0.6)", maxWidth: 520, margin: "0 auto 52px", lineHeight: 1.9, fontStyle: "italic" }}>
            We arrive at your venue with blooms, brilliance & banquets — turning ordinary spaces into extraordinary memories.
          </p>
          <div style={{ display: "flex", gap: 18, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="cta-btn" style={{ padding: "17px 44px", borderRadius: 2 }} onClick={() => scrollTo("contact")}>Plan My Celebration</button>
            <button style={{ padding: "17px 44px", borderRadius: 2, fontSize: 11, background: "transparent", border: "1px solid rgba(196,120,138,0.25)", color: "rgba(196,120,138,0.8)", fontFamily: "'Montserrat', sans-serif", fontWeight: 500, letterSpacing: 2.5, textTransform: "uppercase", cursor: "pointer", transition: "all 0.35s" }}
              onMouseEnter={e => { const t = e.currentTarget; t.style.borderColor = "rgba(196,120,138,0.6)"; t.style.background = "rgba(196,120,138,0.06)"; t.style.color = "#E8A4B4"; }}
              onMouseLeave={e => { const t = e.currentTarget; t.style.borderColor = "rgba(196,120,138,0.25)"; t.style.background = "transparent"; t.style.color = "rgba(196,120,138,0.8)"; }}
              onClick={() => scrollTo("services")}>Explore Services</button>
          </div>
          <div style={{ marginTop: 90, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, opacity: 0.35 }}>
            <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 8, letterSpacing: 5, color: "#C4788A", textTransform: "uppercase" }}>Scroll</div>
            <div style={{ width: 1, height: 48, background: "linear-gradient(180deg, #C4788A, transparent)", animation: "float-gentle 2s ease-in-out infinite" }} />
          </div>
        </div>
      </section>

      {/* STATS */}
      <div style={{ borderTop: "1px solid rgba(196,120,138,0.1)", borderBottom: "1px solid rgba(196,120,138,0.1)", background: "linear-gradient(90deg, rgba(123,63,94,0.08), rgba(196,120,138,0.05), rgba(123,63,94,0.08))", padding: "44px 48px", display: "flex", justifyContent: "center", gap: "clamp(36px, 8vw, 110px)", flexWrap: "wrap", position: "relative", zIndex: 2 }}>
        {[["500+","Events Done"],["10K+","Happy Guests"],["5.0★","Avg Rating"],["6+","Years Active"]].map(([n,l]) => (
          <div key={l} style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(32px,4vw,48px)" }} className="rose-text">{n}</div>
            <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, letterSpacing: 3, color: "rgba(196,120,138,0.45)", textTransform: "uppercase", marginTop: 6 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* SERVICES */}
      <section id="services" style={{ padding: "110px 48px", maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <div className="section-tag" style={{ marginBottom: 18 }}>✦ What We Do ✦</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(34px,5vw,58px)", lineHeight: 1.1, marginBottom: 20 }} className="rose-text">Our Services</h2>
          <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: 18, color: "rgba(200,186,168,0.45)", maxWidth: 420, margin: "0 auto" }}>Every element crafted, every detail considered — at your venue.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(330px, 1fr))", gap: 22 }}>
          {services.map((s, i) => (
            <div key={i} className="glass-rose metal-surface" style={{ borderRadius: 6, padding: "40px 34px", position: "relative", overflow: "hidden", cursor: "default" }}
              onMouseEnter={() => setHoveredService(i)} onMouseLeave={() => setHoveredService(null)}>
              <div className="corner-tl" /><div className="corner-tr" /><div className="corner-bl" /><div className="corner-br" />
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, rgba(196,120,138,${hoveredService === i ? 0.6 : 0.15}), transparent)`, transition: "all 0.4s" }} />
              <div style={{ fontSize: 38, marginBottom: 22, display: "inline-block", animation: hoveredService === i ? "float-gentle 2s ease-in-out infinite" : "none", filter: "drop-shadow(0 0 8px rgba(196,120,138,0.3))" }}>{s.icon}</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: 20, color: "#E2C5CF", marginBottom: 14 }}>{s.title}</h3>
              <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: 15, color: "rgba(180,150,160,0.6)", lineHeight: 1.9 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" style={{ padding: "100px 48px", background: "linear-gradient(180deg, transparent, rgba(13,15,28,0.6), transparent)", borderTop: "1px solid rgba(196,120,138,0.08)", position: "relative", zIndex: 2 }}>
        <div style={{ textAlign: "center", marginBottom: 70 }}>
          <div className="section-tag" style={{ marginBottom: 18 }}>✦ Our Work ✦</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(34px,5vw,58px)" }} className="rose-text">Event Showcase</h2>
        </div>
        <div className="gallery-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "240px 200px", gap: 16, maxWidth: 1100, margin: "0 auto" }}>
          {[
            { emoji: "💍", label: "Wedding Décor", sub: "Grand floral arch & mandap", col: "1 / 2" },
            { emoji: "🎂", label: "Birthday Bash", sub: "Table styling & lighting", col: undefined },
            { emoji: "🌹", label: "Floral Walls", sub: "Fresh bloom installations", col: undefined },
            { emoji: "🕯️", label: "Candlelit Soirée", sub: "Intimate evening setup", col: undefined },
            { emoji: "🎭", label: "Corporate Gala", sub: "Professional elegance", col: undefined },
            { emoji: "🌺", label: "Mehendi Night", sub: "Vibrant traditional décor", col: undefined },
          ].map((g, i) => (
            <div key={i} style={{ borderRadius: 4, overflow: "hidden", position: "relative", gridColumn: g.col, background: `radial-gradient(ellipse at ${i%2===0?"30% 30%":"70% 70%"}, rgba(123,63,94,0.25), rgba(7,8,15,0.95))`, border: "1px solid rgba(196,120,138,0.1)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all 0.4s cubic-bezier(0.23,1,0.32,1)" }}
              onMouseEnter={e => { const t = e.currentTarget; t.style.borderColor = "rgba(196,120,138,0.45)"; t.style.transform = "scale(1.02)"; t.style.boxShadow = "0 20px 60px rgba(123,63,94,0.25)"; }}
              onMouseLeave={e => { const t = e.currentTarget; t.style.borderColor = "rgba(196,120,138,0.1)"; t.style.transform = "scale(1)"; t.style.boxShadow = "none"; }}>
              <div style={{ fontSize: i===0?56:44, marginBottom: 14, filter: "drop-shadow(0 4px 12px rgba(196,120,138,0.3))" }}>{g.emoji}</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: 16, color: "#E2C5CF", marginBottom: 5 }}>{g.label}</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: 13, color: "rgba(180,150,160,0.5)" }}>{g.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "110px 48px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <div className="section-tag" style={{ marginBottom: 18 }}>✦ Our Story ✦</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(30px,4vw,50px)", lineHeight: 1.15, marginBottom: 30 }} className="rose-text">We Bring the<br />Celebration to You</h2>
            <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: 17, color: "rgba(200,186,168,0.55)", lineHeight: 2, marginBottom: 22 }}>
              Pihu Events was born from a deep love for bringing people together in beautiful spaces. Every event we touch becomes a story worth telling.
            </p>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, color: "rgba(180,150,160,0.45)", lineHeight: 2, marginBottom: 36 }}>
              We don't own a venue — we come to <em>yours</em>. Home, banquet hall, farmhouse, rooftop. We arrive with florals, decor, and catering, and we leave behind memories.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              {["Floral Design","Food Catering","Event Décor","Themed Parties","Mandap Setup"].map(tag => (
                <span key={tag} style={{ padding: "7px 18px", border: "1px solid rgba(196,120,138,0.2)", borderRadius: 2, fontFamily: "'Montserrat', sans-serif", fontSize: 9, fontWeight: 500, letterSpacing: 2, textTransform: "uppercase", color: "rgba(196,120,138,0.55)", background: "rgba(196,120,138,0.04)" }}>{tag}</span>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {[
              { icon: "🎯", title: "Personalised for You", desc: "No two events are the same. We listen to your vision and design every element around it." },
              { icon: "👑", title: "Premium Everything", desc: "Finest fresh florals, quality ingredients, top-tier décor materials — always." },
              { icon: "📞", title: "Direct & Transparent", desc: "Talk to us directly. Pricing is based on your actual needs — honest, clear and fair." },
            ].map((item, i) => (
              <div key={i} className="metal-surface" style={{ borderRadius: 5, padding: "24px 28px", display: "flex", gap: 20, alignItems: "flex-start", position: "relative" }}>
                <div className="corner-tl" /><div className="corner-br" />
                <div style={{ fontSize: 26, flexShrink: 0, filter: "drop-shadow(0 2px 8px rgba(196,120,138,0.25))" }}>{item.icon}</div>
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: 16, color: "#E2C5CF", marginBottom: 8 }}>{item.title}</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: 14, color: "rgba(180,150,160,0.5)", lineHeight: 1.75 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "80px 48px", borderTop: "1px solid rgba(196,120,138,0.08)", position: "relative", zIndex: 2, background: "linear-gradient(180deg, transparent, rgba(13,15,28,0.4), transparent)" }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-tag" style={{ marginBottom: 18 }}>✦ Common Questions ✦</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(30px,4vw,48px)" }} className="rose-text">FAQ</h2>
          </div>
          {faqs.map((f, i) => (
            <div key={i} style={{ borderBottom: "1px solid rgba(196,120,138,0.1)" }}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: "100%", background: "none", border: "none", color: openFaq === i ? "#E2C5CF" : "rgba(200,186,168,0.65)", fontFamily: "'Playfair Display', serif", fontSize: 18, textAlign: "left", padding: "22px 0", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", transition: "color 0.3s" }}>
                <span>{f.q}</span>
                <span style={{ color: "rgba(196,120,138,0.6)", fontSize: 20, transform: openFaq === i ? "rotate(45deg)" : "none", transition: "transform 0.3s", display: "inline-block", flexShrink: 0, marginLeft: 16 }}>✦</span>
              </button>
              {openFaq === i && (
                <div style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: 15, color: "rgba(180,150,160,0.5)", lineHeight: 2, padding: "0 0 22px", animation: "slide-down 0.3s ease" }}>{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "110px 48px", textAlign: "center", position: "relative", zIndex: 2, borderTop: "1px solid rgba(196,120,138,0.08)" }}>
        <div style={{ maxWidth: 660, margin: "0 auto" }}>
          <div className="section-tag" style={{ marginBottom: 20 }}>✦ Reach Out ✦</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(34px,5vw,58px)", marginBottom: 22 }} className="rose-text">Book Your Event</h2>
          <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: 18, color: "rgba(200,186,168,0.45)", lineHeight: 1.9, marginBottom: 64 }}>
            Pricing depends on your event size, venue and vision. Let's talk — no obligation, just a friendly conversation.
          </p>
          <div className="metal-surface" style={{ borderRadius: 8, padding: "56px 48px", position: "relative", overflow: "hidden", animation: "border-glow 4s ease-in-out infinite" }}>
            <div className="corner-tl" /><div className="corner-tr" /><div className="corner-bl" /><div className="corner-br" />
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent, rgba(196,120,138,0.5), transparent)" }} />
            <div style={{ fontSize: 50, marginBottom: 18, filter: "drop-shadow(0 4px 16px rgba(196,120,138,0.3))" }}>📞</div>
            <div className="section-tag" style={{ marginBottom: 18 }}>CALL OR WHATSAPP</div>
            <a href="tel:+919729377447" style={{ textDecoration: "none" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(28px,5vw,48px)", letterSpacing: 1, marginBottom: 10, cursor: "pointer" }} className="rose-text">+91 97293 77447</div>
            </a>
            <div style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: 15, color: "rgba(180,150,160,0.4)", marginBottom: 44 }}>Available for calls & WhatsApp — voice & text</div>
            <div style={{ display: "flex", gap: 18, justifyContent: "center", flexWrap: "wrap" }}>
              <a href="tel:+919729377447" style={{ textDecoration: "none" }}>
                <button className="cta-btn" style={{ padding: "16px 36px", borderRadius: 2, display: "flex", alignItems: "center", gap: 10 }}>📞 &nbsp; Call Now</button>
              </a>
              <a href="https://wa.me/919729377447" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                <button style={{ padding: "16px 36px", borderRadius: 2, fontSize: 11, background: "linear-gradient(135deg, #0f2e16, #1a5c2a, #25a83a, #1a5c2a, #0f2e16)", backgroundSize: "200% auto", color: "#c8f0d0", fontFamily: "'Montserrat', sans-serif", fontWeight: 600, letterSpacing: 2.5, textTransform: "uppercase", border: "none", cursor: "pointer", animation: "shimmer-rose 4s linear infinite", boxShadow: "0 4px 24px rgba(25,100,40,0.3)", display: "flex", alignItems: "center", gap: 10 }}>💬 &nbsp; WhatsApp</button>
              </a>
            </div>
            <div style={{ marginTop: 42, paddingTop: 28, borderTop: "1px solid rgba(196,120,138,0.1)", fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: 14, color: "rgba(180,150,160,0.35)" }}>
              "Tell us your date, venue & guest count — we'll design your perfect celebration."
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "linear-gradient(180deg, rgba(13,15,28,0.8) 0%, #04040A 100%)", borderTop: "1px solid rgba(196,120,138,0.12)", padding: "64px 48px 32px", position: "relative", zIndex: 2 }}>
        <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(196,120,138,0.35), #C4788A, rgba(196,120,138,0.35), transparent)", marginBottom: 64 }} />
        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 64, maxWidth: 1100, margin: "0 auto 56px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 13, marginBottom: 26 }}>
              <div style={{ width: 46, height: 46, borderRadius: "50%", background: "radial-gradient(ellipse at 35% 25%, #3a1828, #0d0810)", border: "1px solid rgba(196,120,138,0.35)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, boxShadow: "inset 0 1px 0 rgba(232,164,180,0.2)" }}>🌸</div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 20 }} className="rose-text">Pihu Events</div>
                <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 7, letterSpacing: 4, color: "rgba(196,120,138,0.4)", marginTop: 3, textTransform: "uppercase" }}>Luxury Celebrations</div>
              </div>
            </div>
            <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: 15, color: "rgba(180,150,160,0.35)", lineHeight: 1.9, maxWidth: 280 }}>Transforming your spaces into extraordinary celebrations with lush florals, regal décor & exquisite catering.</p>
          </div>
          <div>
            <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 9, fontWeight: 600, letterSpacing: 4, color: "rgba(196,120,138,0.4)", textTransform: "uppercase", marginBottom: 26 }}>Navigate</div>
            {[["hero","Home"],["services","Services"],["gallery","Gallery"],["about","About"],["contact","Contact"]].map(([id,label]) => (
              <div key={id} style={{ marginBottom: 14 }}><span className="nav-item" style={{ fontSize: 10, color: "rgba(200,186,168,0.4)" }} onClick={() => scrollTo(id)}>{label}</span></div>
            ))}
          </div>
          <div>
            <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 9, fontWeight: 600, letterSpacing: 4, color: "rgba(196,120,138,0.4)", textTransform: "uppercase", marginBottom: 26 }}>Contact</div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, color: "rgba(180,150,160,0.4)", lineHeight: 2.2 }}>
              <div>📞 <a href="tel:+919729377447" style={{ color: "rgba(196,120,138,0.65)", textDecoration: "none" }}>+91 97293 77447</a></div>
              <div>💬 <a href="https://wa.me/919729377447" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(196,120,138,0.65)", textDecoration: "none" }}>WhatsApp Us</a></div>
              <div style={{ fontSize: 13, fontStyle: "italic", marginTop: 14, color: "rgba(180,150,160,0.25)" }}>We come to your venue —<br />anywhere, anytime.</div>
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(196,120,138,0.08)", paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14, maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, color: "rgba(180,150,160,0.25)", letterSpacing: 1 }}>© 2025 Pihu Events. All Rights Reserved.</div>
          <div className="ornament-line" style={{ flex: 1, maxWidth: 180 }}><span style={{ color: "rgba(196,120,138,0.3)", fontSize: 12 }}>❋</span></div>
          <div style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: 12, color: "rgba(180,150,160,0.25)" }}>Crafted with love & roses</div>
        </div>
      </footer>
    </div>
  );
}
