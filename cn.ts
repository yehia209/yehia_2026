@import "tailwindcss";

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body, #root {
  width: 100%;
  height: 100%;
  overflow-x: hidden;
  background: #000;
}

body {
  font-family: 'Cairo', 'Tajawal', sans-serif;
  direction: rtl;
  text-align: center;
}

/* ─── KEYFRAMES ─── */

@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(28px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes blurReveal {
  from { opacity: 0; filter: blur(18px); transform: scale(1.04); }
  to   { opacity: 1; filter: blur(0px);  transform: scale(1); }
}

@keyframes moonGlow {
  0%,100% { filter: drop-shadow(0 0 18px rgba(253,220,120,0.45)) drop-shadow(0 0 40px rgba(253,200,80,0.2)); }
  50%      { filter: drop-shadow(0 0 32px rgba(253,220,120,0.75)) drop-shadow(0 0 70px rgba(253,200,80,0.35)); }
}

@keyframes particleDrift {
  0%   { transform: translateY(0px)   translateX(0px)   scale(1);   opacity: 0; }
  15%  { opacity: 1; }
  85%  { opacity: 0.7; }
  100% { transform: translateY(-120px) translateX(20px)  scale(0.4); opacity: 0; }
}

@keyframes particleDriftLeft {
  0%   { transform: translateY(0px)   translateX(0px)    scale(1);   opacity: 0; }
  15%  { opacity: 0.8; }
  85%  { opacity: 0.5; }
  100% { transform: translateY(-100px) translateX(-25px)  scale(0.3); opacity: 0; }
}

@keyframes dawnRise {
  0%   { opacity: 0; transform: scaleX(1.0); }
  100% { opacity: 1; transform: scaleX(1.0); }
}

@keyframes starTwinkle {
  0%,100% { opacity: 0.6; transform: scale(1); }
  50%     { opacity: 1;   transform: scale(1.3); }
}

@keyframes geometricPulse {
  0%,100% { opacity: 0.04; }
  50%     { opacity: 0.08; }
}

@keyframes shimmer {
  0%   { background-position: -200% center; }
  100% { background-position: 200% center; }
}

@keyframes breathe {
  0%,100% { transform: scale(1); }
  50%     { transform: scale(1.012); }
}

@keyframes signatureFade {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 0.35; transform: translateY(0); }
}

/* ─── UTILITY ANIMATION CLASSES ─── */

.anim-fade-in {
  animation: fadeIn ease-out both;
}

.anim-fade-in-up {
  animation: fadeInUp ease-out both;
}

.anim-blur-reveal {
  animation: blurReveal ease-out both;
}

/* ─── PARTICLES ─── */

.particle {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

/* ─── GOLD SHIMMER TEXT ─── */

.gold-shimmer {
  background: linear-gradient(
    90deg,
    #c9982a 0%,
    #f5d87a 30%,
    #fef3b0 50%,
    #f5d87a 70%,
    #c9982a 100%
  );
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: shimmer 5s linear infinite;
}

/* ─── GEOMETRIC SVG BACKGROUND ─── */

.geometric-bg {
  animation: geometricPulse 6s ease-in-out infinite;
}

/* ─── MOON GLOW ─── */

.moon-glow {
  animation: moonGlow 4s ease-in-out infinite;
}

/* ─── TALBIYAH FONT ─── */

.font-amiri {
  font-family: 'Amiri', serif;
}

.font-cairo {
  font-family: 'Cairo', sans-serif;
}

.font-tajawal {
  font-family: 'Tajawal', sans-serif;
}

/* ─── SCROLLBAR ─── */

::-webkit-scrollbar { width: 0; }

/* ─── GLOW DIVIDER ─── */

.glow-line {
  width: 1px;
  background: linear-gradient(to bottom, transparent, rgba(245,216,122,0.6), transparent);
  margin: 0 auto;
}

/* ─── HORIZONTAL GLOW DIVIDER ─── */
.glow-line-h {
  height: 1px;
  background: linear-gradient(to right, transparent, rgba(245,216,122,0.5), transparent);
  margin: 0 auto;
}
