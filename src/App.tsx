import React, { useEffect } from 'react';
import { LanguageProvider, useLanguage } from './LanguageContext';
import { Globe, ArrowRight, BrainCircuit, LineChart, Zap, Mail, Link2 } from 'lucide-react';

const RevealOnScroll = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => {
  const ref = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (delay) {
            (entry.target as HTMLElement).style.animationDelay = `${delay}s`;
          }
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return <div ref={ref} className="reveal">{children}</div>;
};

const NavBar = () => {
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <nav>
      <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '1.25rem', letterSpacing: '0.05em' }}>
        CANEVA <span style={{ fontWeight: 400 }}>CAPITAL</span>
      </div>
      <div className="nav-links">
        <a href="#services">{t.nav.services}</a>
        <a href="#how-we-work">{t.nav.howWeWork}</a>
        <a href="#about">{t.nav.about}</a>
        <a href="#contact">{t.nav.contact}</a>
        <button className="lang-toggle" onClick={toggleLanguage} style={{ cursor: 'pointer' }}>
          <Globe size={16} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
          {language.toUpperCase()}
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  const { t } = useLanguage();
  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: '7rem 2rem 2rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: 0, left: 0, width: '100%', height: '100%',
        backgroundImage: 'url(/hero_bg.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.1,
        zIndex: -1,
        filter: 'grayscale(100%)'
      }}></div>

      <div style={{ maxWidth: '800px', margin: '0 auto' }} className="text-center">
        <RevealOnScroll>
          <div style={{
            display: 'inline-block',
            padding: '0.35rem 1rem',
            border: '1px solid var(--color-black)',
            borderRadius: '50px',
            fontSize: '0.75rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            marginBottom: '2rem',
            letterSpacing: '0.05em'
          }}>
            <Zap size={12} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'text-bottom' }} />
            {t.hero.badge}
          </div>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>{t.hero.title}</h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--color-slate-gray)', marginBottom: '3rem', maxWidth: '650px', margin: '0 auto 3rem' }}>
            {t.hero.description}
          </p>
          <a href="mailto:canevacapitalsrl@gmail.com">
            <button className="ghost-btn" style={{ padding: '1rem 2.5rem', fontSize: '1rem' }}>
              {t.hero.cta} <ArrowRight size={16} style={{ display: 'inline', marginLeft: '8px', verticalAlign: 'text-bottom' }} />
            </button>
          </a>
        </RevealOnScroll>
      </div>
    </section>
  );
};

const Services = () => {
  const { t } = useLanguage();
  return (
    <section id="services" className="section">
      <RevealOnScroll>
        <h2 className="text-center" style={{ fontSize: '2.5rem', marginBottom: '4rem' }}>{t.services.title}</h2>
      </RevealOnScroll>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
        <RevealOnScroll delay={0.1}>
          <div style={{ padding: '2.5rem', border: '1px solid rgba(0,0,0,0.1)', height: '100%', transition: 'all 0.3s' }} className="service-card">
            <BrainCircuit size={40} strokeWidth={1} style={{ marginBottom: '1.5rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{t.services.ai.title}</h3>
            <p className="text-gray">{t.services.ai.desc}</p>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={0.2}>
          <div style={{ padding: '2.5rem', border: '1px solid rgba(0,0,0,0.1)', height: '100%', transition: 'all 0.3s' }} className="service-card">
            <LineChart size={40} strokeWidth={1} style={{ marginBottom: '1.5rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{t.services.finance.title}</h3>
            <p className="text-gray">{t.services.finance.desc}</p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

const HowWeWork = () => {
  const { t } = useLanguage();
  return (
    <section id="how-we-work" className="section" style={{ backgroundColor: '#FAFAFA' }}>
      <RevealOnScroll>
        <h2 className="text-center" style={{ fontSize: '2.5rem', marginBottom: '4rem' }}>{t.howWeWork.title}</h2>
      </RevealOnScroll>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
        {[t.howWeWork.step1, t.howWeWork.step2, t.howWeWork.step3].map((step, idx) => (
          <RevealOnScroll key={idx} delay={idx * 0.1}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              padding: '2rem',
              backgroundColor: 'var(--color-white)',
              borderLeft: '4px solid var(--color-black)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.03)'
            }}>
              <h3 style={{ margin: 0, fontSize: '1.25rem', fontFamily: 'var(--font-sans)', fontWeight: 500 }}>{step}</h3>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
};

const About = () => {
  const { t } = useLanguage();
  return (
    <section id="about" className="section">
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <RevealOnScroll>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>{t.about.title}</h2>
          <div style={{ width: '60px', height: '1px', backgroundColor: 'var(--color-black)', margin: '0 auto 2rem' }}></div>
          <p style={{ fontSize: '1.1rem', color: 'var(--color-slate-gray)' }}>{t.about.desc}</p>
        </RevealOnScroll>
      </div>
    </section>
  );
};

const Contact = () => {
  const { t } = useLanguage();
  return (
    <section id="contact" style={{ padding: '6rem 2rem', backgroundColor: 'var(--color-black)', color: 'var(--color-white)', textAlign: 'center' }}>
      <RevealOnScroll>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>{t.contact.title}</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '3rem' }}>
          <a href={`mailto:${t.contact.email}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-white)' }}>
            <Mail size={20} strokeWidth={1.5} />
            <span style={{ fontWeight: 300 }}>{t.contact.email}</span>
          </a>
          <a href="https://it.linkedin.com/company/caneva-capital" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-white)' }}>
            <Link2 size={20} strokeWidth={1.5} />
            <span style={{ fontWeight: 300 }}>{t.contact.linkedin}</span>
          </a>
        </div>
        <a href={`mailto:${t.contact.email}`}>
          <button className="ghost-btn" style={{
            borderColor: 'var(--color-white)',
            color: 'var(--color-white)',
            background: 'transparent'
          }}>
            {t.contact.cta}
          </button>
        </a>
      </RevealOnScroll>
      <div style={{ marginTop: '5rem', fontSize: '0.8rem', color: '#555' }}>
        &copy; {new Date().getFullYear()} Caneva Capital S.r.l.s. - Padua, Italy.
      </div>
    </section>
  );
};

const FloatingCTA = () => {
  const { t } = useLanguage();
  return (
    <a href={`mailto:${t.contact.email}`}>
      <button className="ghost-btn floating-cta" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', fontSize: '0.9rem' }}>
        <Mail size={16} />
        {t.hero.cta}
      </button>
    </a>
  );
};

const Main = () => {
  return (
    <div style={{ position: 'relative' }}>
      <NavBar />
      <Hero />
      <Services />
      <HowWeWork />
      <About />
      <Contact />
      <FloatingCTA />

      {/* Add a subtle style for service card hover since standard hover isn't inline-friendly without pseudo classes */}
      <style>{`
        .service-card:hover {
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          transform: translateY(-5px);
        }
      `}</style>
    </div>
  );
};

function App() {
  return (
    <LanguageProvider>
      <Main />
    </LanguageProvider>
  );
}

export default App;
