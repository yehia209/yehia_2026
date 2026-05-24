import { useEffect, useRef, useState } from 'react';
import './index.css';

/* ═══════════════════════════════════════════
   PARTICLE COMPONENT
═══════════════════════════════════════════ */
interface ParticleConfig {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  type: 'left' | 'right';
  opacity: number;
  color: string;
}

function generateParticles(count: number): ParticleConfig[] {
  const colors = [
    'rgba(253,220,120,1)',
    'rgba(245,200,80,1)',
    'rgba(255,235,150,1)',
    'rgba(200,160,60,1)',
    'rgba(255,245,180,1)',
  ];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: 30 + Math.random() * 60,
    size: 0.8 + Math.random() * 2.2,
    delay: Math.random() * 10,
    duration: 7 + Math.random() * 12,
    type: Math.random() > 0.5 ? 'right' : 'left',
    opacity: 0.4 + Math.random() * 0.6,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));
}

/* ═══════════════════════════════════════════
   STAR COMPONENT
═══════════════════════════════════════════ */
interface StarConfig {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  dur: number;
}

function generateStars(count: number): StarConfig[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 55,
    size: 0.5 + Math.random() * 1.5,
    delay: Math.random() * 5,
    dur: 2 + Math.random() * 4,
  }));
}

const PARTICLES = generateParticles(55);
const STARS = generateStars(80);

/* ═══════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════ */
export default function App() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioStartedRef = useRef(false);
  const fadeTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // ── Animation phase states ──
  const [showCrescent, setShowCrescent]         = useState(false);
  const [showParticles, setShowParticles]       = useState(false);
  const [showDawn, setShowDawn]                 = useState(false);
  const [showTalbiyah, setShowTalbiyah]         = useState(false);
  const [showVerse, setShowVerse]               = useState(false);
  const [showMessage, setShowMessage]           = useState(false);
  const [showSignature, setShowSignature]       = useState(false);

  /* ── Audio fade helper ── */
  const doFadeIn = (audio: HTMLAudioElement) => {
    if (fadeTimerRef.current) return;
    let vol = 0;
    fadeTimerRef.current = setInterval(() => {
      vol = Math.min(vol + 0.012, 0.72);
      audio.volume = vol;
      if (vol >= 0.72 && fadeTimerRef.current) {
        clearInterval(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
    }, 120);
  };

  /* ── Setup audio & attempt autoplay ── */
  useEffect(() => {
    const audio = new Audio(
      'https://drive.google.com/uc?export=download&id=1nQ0A03j-Q-wy86ClmIBgUVJ3-v-4j15B'
    );
    audio.preload = 'auto';
    audio.loop = false;
    audio.volume = 0;
    audioRef.current = audio;

    const tryPlay = () => {
      if (audioStartedRef.current) return;
      audioStartedRef.current = true;
      audio.play().then(() => doFadeIn(audio)).catch(() => {
        audioStartedRef.current = false;
      });
    };

    // Attempt autoplay immediately
    audio.play().then(() => {
      audioStartedRef.current = true;
      doFadeIn(audio);
    }).catch(() => {
      // Autoplay blocked — wait for first interaction
      const unlock = () => {
        tryPlay();
        window.removeEventListener('click', unlock);
        window.removeEventListener('touchstart', unlock);
        window.removeEventListener('scroll', unlock);
        window.removeEventListener('keydown', unlock);
      };
      window.addEventListener('click', unlock, { passive: true });
      window.addEventListener('touchstart', unlock, { passive: true });
      window.addEventListener('scroll', unlock, { passive: true });
      window.addEventListener('keydown', unlock, { passive: true });
    });

    return () => {
      if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
      audio.pause();
    };
  }, []);

  /* ── Cinematic timeline ── */
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => setShowCrescent(true),    300));
    timers.push(setTimeout(() => setShowParticles(true),   900));
    timers.push(setTimeout(() => setShowDawn(true),        1800));
    timers.push(setTimeout(() => setShowTalbiyah(true),    2800));
    timers.push(setTimeout(() => setShowVerse(true),       7200));
    timers.push(setTimeout(() => setShowMessage(true),     11500));
    timers.push(setTimeout(() => setShowSignature(true),   14000));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden" dir="rtl">

      {/* ══════════════════════════════════
          BACKGROUND LAYERS
      ══════════════════════════════════ */}

      {/* Deep sky background */}
      <div
        className="fixed inset-0 z-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, #1a1008 0%, #0d0b06 35%, #06060a 65%, #020208 100%)',
        }}
      />

      {/* Dawn BG image */}
      <div
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: 'url(/eid-dawn-sky.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          backgroundRepeat: 'no-repeat',
          opacity: showDawn ? 0.28 : 0,
          transition: 'opacity 4s ease',
          mixBlendMode: 'screen',
        }}
      />

      {/* Golden dawn gradient glow */}
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 100% 45% at 50% 100%, rgba(200,130,20,0.22) 0%, rgba(180,100,10,0.10) 45%, transparent 70%)',
          opacity: showDawn ? 1 : 0,
          transition: 'opacity 5s ease 1s',
        }}
      />

      {/* Horizontal golden horizon line */}
      <div
        className="fixed bottom-0 left-0 right-0 z-0 pointer-events-none"
        style={{
          height: '35%',
          background: 'linear-gradient(to top, rgba(180,110,10,0.18) 0%, rgba(160,90,5,0.08) 40%, transparent 100%)',
          opacity: showDawn ? 1 : 0,
          transition: 'opacity 6s ease 2s',
        }}
      />

      {/* Geometric pattern overlay */}
      <div
        className="fixed inset-0 z-0 pointer-events-none geometric-bg"
        style={{
          backgroundImage: 'url(/geometric-pattern.png)',
          backgroundSize: '320px 320px',
          backgroundRepeat: 'repeat',
          opacity: 0.045,
          mixBlendMode: 'overlay',
        }}
      />

      {/* ══════════════════════════════════
          STARS
      ══════════════════════════════════ */}
      <div className="fixed inset-0 z-1 pointer-events-none overflow-hidden">
        {STARS.map(s => (
          <div
            key={s.id}
            className="absolute rounded-full"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              background: 'rgba(255,248,230,0.9)',
              boxShadow: `0 0 ${s.size * 2}px rgba(255,248,210,0.8)`,
              opacity: showCrescent ? undefined : 0,
              animation: showCrescent
                ? `starTwinkle ${s.dur}s ease-in-out ${s.delay}s infinite, fadeIn 2.5s ease ${s.delay * 0.2}s both`
                : 'none',
            }}
          />
        ))}
      </div>

      {/* ══════════════════════════════════
          PARTICLES (floating dust)
      ══════════════════════════════════ */}
      <div className="fixed inset-0 z-1 pointer-events-none overflow-hidden">
        {showParticles && PARTICLES.map(p => (
          <div
            key={p.id}
            className="particle absolute"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              background: p.color,
              boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
              animationName: p.type === 'right' ? 'particleDrift' : 'particleDriftLeft',
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              animationTimingFunction: 'ease-out',
              animationIterationCount: 'infinite',
              animationFillMode: 'both',
            }}
          />
        ))}
      </div>

      {/* ══════════════════════════════════
          CRESCENT MOON (SVG)
      ══════════════════════════════════ */}
      <div
        className="fixed z-10 pointer-events-none"
        style={{
          top: '6%',
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: showCrescent ? 1 : 0,
          transition: 'opacity 3s ease',
        }}
      >
        <svg
          width="90"
          height="90"
          viewBox="0 0 90 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="moon-glow"
          style={{ display: 'block' }}
        >
          {/* Outer glow circle */}
          <circle cx="45" cy="45" r="42" fill="rgba(253,210,90,0.04)" />
          <circle cx="45" cy="45" r="34" fill="rgba(253,210,90,0.06)" />
          {/* Crescent shape using path */}
          <path
            d="M55 20C42 20 32 30 32 44C32 58 42 68 55 68C49 68 44 63 44 55C44 47 48 41 55 38C48 38 44 32 44 25C44 22 49 20 55 20Z"
            fill="none"
          />
          {/* Crescent via circle-clip technique */}
          <defs>
            <clipPath id="crescent-clip">
              <circle cx="44" cy="45" r="28" />
            </clipPath>
          </defs>
          <circle cx="48" cy="45" r="26" fill="rgba(253,215,95,0.92)" />
          <circle cx="58" cy="43" r="22" fill="#06060a" clipPath="url(#crescent-clip)" />

          {/* Star near crescent */}
          <polygon
            points="73,22 74.2,26 78,26 75.1,28.3 76.4,32 73,29.8 69.6,32 70.9,28.3 68,26 71.8,26"
            fill="rgba(253,215,95,0.75)"
            style={{ filter: 'drop-shadow(0 0 4px rgba(253,215,95,0.9))' }}
          />
        </svg>
      </div>

      {/* ══════════════════════════════════
          MAIN CONTENT (scrollable)
      ══════════════════════════════════ */}
      <div className="relative z-20 flex flex-col items-center justify-start min-h-screen">

        {/* ── TOP SPACER (sky/moon area) ── */}
        <div style={{ height: 'clamp(130px, 20vh, 180px)' }} />

        {/* ── TALBIYAH SECTION ── */}
        <section
          className="w-full flex flex-col items-center px-5"
          style={{ maxWidth: '720px', margin: '0 auto' }}
        >
          {/* Decorative top ornament */}
          {showTalbiyah && (
            <div
              className="mb-6 anim-fade-in"
              style={{ animationDuration: '2s', animationDelay: '0.2s' }}
            >
              <OrnamentDivider />
            </div>
          )}

          {/* Talbiyah Arabic text */}
          {showTalbiyah && (
            <div
              className="anim-blur-reveal text-center"
              style={{ animationDuration: '2.8s', animationDelay: '0.1s' }}
            >
              <p
                className="font-amiri leading-loose"
                style={{
                  fontSize: 'clamp(1.45rem, 4.5vw, 2.2rem)',
                  color: '#f8e98a',
                  textShadow: '0 0 30px rgba(245,210,80,0.55), 0 0 60px rgba(230,180,40,0.25)',
                  lineHeight: '2.1',
                  letterSpacing: '0.02em',
                }}
              >
                لَبَّيْكَ اللهم لَبَّيْك
              </p>
              <p
                className="font-amiri leading-loose anim-blur-reveal"
                style={{
                  fontSize: 'clamp(1.25rem, 4vw, 1.95rem)',
                  color: '#f8e98a',
                  textShadow: '0 0 30px rgba(245,210,80,0.55), 0 0 60px rgba(230,180,40,0.25)',
                  lineHeight: '2.1',
                  letterSpacing: '0.02em',
                  animationDuration: '3s',
                  animationDelay: '0.8s',
                }}
              >
                لَبَّيْكَ لا شريكَ لك لَبَّيْك
              </p>
              <p
                className="font-amiri leading-loose anim-blur-reveal"
                style={{
                  fontSize: 'clamp(1.1rem, 3.5vw, 1.75rem)',
                  color: 'rgba(248,233,138,0.88)',
                  textShadow: '0 0 25px rgba(245,210,80,0.45)',
                  lineHeight: '2.1',
                  letterSpacing: '0.02em',
                  animationDuration: '3s',
                  animationDelay: '1.6s',
                }}
              >
                إنَّ الحمدَ والنعمةَ لك والمُلك
              </p>
              <p
                className="font-amiri leading-loose anim-blur-reveal"
                style={{
                  fontSize: 'clamp(1.1rem, 3.5vw, 1.75rem)',
                  color: 'rgba(248,233,138,0.88)',
                  textShadow: '0 0 25px rgba(245,210,80,0.45)',
                  lineHeight: '2.1',
                  letterSpacing: '0.02em',
                  animationDuration: '3s',
                  animationDelay: '2.2s',
                }}
              >
                لا شريكَ لك
              </p>
            </div>
          )}

          {/* Decorative bottom ornament */}
          {showTalbiyah && (
            <div
              className="mt-6 anim-fade-in"
              style={{ animationDuration: '2s', animationDelay: '3s' }}
            >
              <OrnamentDivider />
            </div>
          )}
        </section>

        {/* ── SPACER ── */}
        <div style={{ height: 'clamp(60px, 10vh, 100px)' }} />

        {/* ── QURAN VERSE SECTION ── */}
        {showVerse && (
          <section
            className="w-full flex flex-col items-center px-5"
            style={{ maxWidth: '680px', margin: '0 auto' }}
          >
            {/* Soft glow horizontal line */}
            <div
              className="glow-line-h w-3/5 mb-10 anim-fade-in"
              style={{ animationDuration: '2s' }}
            />

            {/* Verse text */}
            <div
              className="anim-blur-reveal text-center"
              style={{ animationDuration: '3s', animationDelay: '0.4s' }}
            >
              <p
                className="font-amiri"
                style={{
                  fontSize: 'clamp(1.35rem, 4.2vw, 2rem)',
                  color: 'rgba(255,248,220,0.97)',
                  textShadow: '0 0 20px rgba(245,210,100,0.4), 0 2px 40px rgba(200,150,30,0.2)',
                  lineHeight: '2.2',
                  letterSpacing: '0.015em',
                }}
              >
                ﴿ذَٰلِكَ وَمَن يُعَظِّمْ شَعَائِرَ اللَّهِ فَإِنَّهَا مِن تَقْوَى الْقُلُوبِ﴾
              </p>
            </div>

            {/* Verse caption */}
            <div
              className="mt-5 anim-fade-in"
              style={{ animationDuration: '2s', animationDelay: '1.5s' }}
            >
              <p
                className="font-cairo"
                style={{
                  fontSize: 'clamp(0.82rem, 2.2vw, 1rem)',
                  color: 'rgba(215,180,80,0.7)',
                  letterSpacing: '0.08em',
                  fontWeight: 400,
                }}
              >
                سورة الحج — الآية 32
              </p>
            </div>

            {/* Glow line bottom */}
            <div
              className="glow-line-h w-3/5 mt-10 anim-fade-in"
              style={{ animationDuration: '2s', animationDelay: '2s' }}
            />
          </section>
        )}

        {/* ── SPACER ── */}
        <div style={{ height: 'clamp(70px, 12vh, 120px)' }} />

        {/* ── EID MESSAGE SECTION ── */}
        {showMessage && (
          <section
            className="w-full flex flex-col items-center px-6"
            style={{ maxWidth: '600px', margin: '0 auto' }}
          >
            {/* Golden badge icon */}
            <div
              className="mb-8 anim-fade-in"
              style={{ animationDuration: '1.5s' }}
            >
              <GoldenOrb />
            </div>

            {/* Main greeting */}
            <div
              className="anim-fade-in-up text-center"
              style={{ animationDuration: '2s', animationDelay: '0.3s' }}
            >
              <p
                className="font-cairo gold-shimmer"
                style={{
                  fontSize: 'clamp(1.6rem, 5.5vw, 2.6rem)',
                  fontWeight: 700,
                  lineHeight: '1.7',
                  marginBottom: '0.5rem',
                }}
              >
                كل سنة وأنت طيب يا صاحبي 🤍
              </p>
            </div>

            {/* Sub greeting */}
            <div
              className="anim-fade-in-up text-center"
              style={{ animationDuration: '2s', animationDelay: '1s' }}
            >
              <p
                className="font-tajawal"
                style={{
                  fontSize: 'clamp(1.15rem, 3.5vw, 1.65rem)',
                  fontWeight: 400,
                  color: 'rgba(240,225,175,0.85)',
                  lineHeight: '1.9',
                  textShadow: '0 0 20px rgba(220,175,60,0.3)',
                }}
              >
                والعيد الجاي تكون حققت اللي بتتمناه 😉
              </p>
            </div>

            {/* Eid text badge */}
            <div
              className="mt-10 anim-fade-in"
              style={{ animationDuration: '2s', animationDelay: '1.8s' }}
            >
              <div
                style={{
                  border: '1px solid rgba(215,175,60,0.35)',
                  borderRadius: '40px',
                  padding: '10px 36px',
                  background: 'rgba(200,150,30,0.08)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <span
                  className="font-cairo"
                  style={{
                    fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)',
                    color: 'rgba(245,215,100,0.75)',
                    letterSpacing: '0.12em',
                    fontWeight: 500,
                  }}
                >
                  عيد الأضحى المبارك
                </span>
              </div>
            </div>
          </section>
        )}

        {/* ── BOTTOM SPACER ── */}
        <div style={{ height: 'clamp(80px, 14vh, 140px)' }} />

        {/* ── SIGNATURE ── */}
        {showSignature && (
          <footer
            className="w-full flex flex-col items-center pb-10"
            style={{
              animation: 'signatureFade 2.5s ease-out both',
            }}
          >
            <div
              className="glow-line-h mb-6"
              style={{ width: '120px', opacity: 0.4 }}
            />
            <p
              className="font-amiri"
              style={{
                fontSize: 'clamp(0.78rem, 2vw, 0.92rem)',
                color: 'rgba(220,190,100,0.35)',
                letterSpacing: '0.2em',
                fontWeight: 400,
              }}
            >
              يحيى خلف
            </p>
          </footer>
        )}

        {/* ── VERY BOTTOM SPACER ── */}
        <div style={{ height: '40px' }} />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   SUB-COMPONENTS
═══════════════════════════════════════════ */

function OrnamentDivider() {
  return (
    <svg width="260" height="28" viewBox="0 0 260 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Left arm */}
      <line x1="0" y1="14" x2="90" y2="14" stroke="url(#g1)" strokeWidth="0.7" />
      {/* Left diamond */}
      <rect x="88" y="10" width="8" height="8" rx="1" fill="rgba(215,175,60,0.55)" transform="rotate(45 92 14)" />
      {/* Center star-like ornament */}
      <g transform="translate(130,14)">
        <circle cx="0" cy="0" r="5" fill="none" stroke="rgba(215,175,60,0.6)" strokeWidth="0.8" />
        <circle cx="0" cy="0" r="2" fill="rgba(245,210,80,0.7)" />
        {[0,45,90,135,180,225,270,315].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const x2 = Math.cos(rad) * 9;
          const y2 = Math.sin(rad) * 9;
          return (
            <line
              key={i}
              x1={Math.cos(rad) * 5.5}
              y1={Math.sin(rad) * 5.5}
              x2={x2}
              y2={y2}
              stroke="rgba(215,175,60,0.5)"
              strokeWidth="0.7"
            />
          );
        })}
      </g>
      {/* Right diamond */}
      <rect x="164" y="10" width="8" height="8" rx="1" fill="rgba(215,175,60,0.55)" transform="rotate(45 168 14)" />
      {/* Right arm */}
      <line x1="170" y1="14" x2="260" y2="14" stroke="url(#g2)" strokeWidth="0.7" />
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(215,175,60,0)" />
          <stop offset="100%" stopColor="rgba(215,175,60,0.6)" />
        </linearGradient>
        <linearGradient id="g2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(215,175,60,0.6)" />
          <stop offset="100%" stopColor="rgba(215,175,60,0)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function GoldenOrb() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{
        filter: 'drop-shadow(0 0 12px rgba(245,200,60,0.5)) drop-shadow(0 0 30px rgba(220,160,30,0.25))',
        animation: 'breathe 4s ease-in-out infinite',
      }}
    >
      {/* Outer ring */}
      <circle cx="32" cy="32" r="30" stroke="rgba(215,175,60,0.3)" strokeWidth="0.8" />
      <circle cx="32" cy="32" r="24" stroke="rgba(215,175,60,0.2)" strokeWidth="0.6" />
      {/* 8-point star — polygon used below */}
      {/* 8-pointed star polygon */}
      <polygon
        points={(() => {
          const pts = [];
          for (let i = 0; i < 16; i++) {
            const angle = (i * 22.5 - 90) * Math.PI / 180;
            const r = i % 2 === 0 ? 20 : 11;
            pts.push(`${32 + Math.cos(angle) * r},${32 + Math.sin(angle) * r}`);
          }
          return pts.join(' ');
        })()}
        fill="none"
        stroke="rgba(245,210,80,0.55)"
        strokeWidth="0.8"
      />
      {/* Center circle */}
      <circle cx="32" cy="32" r="5" fill="rgba(245,215,90,0.7)" />
      <circle cx="32" cy="32" r="2.5" fill="rgba(255,245,160,0.9)" />
    </svg>
  );
}
