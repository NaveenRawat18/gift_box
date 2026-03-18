import React, { useState, useEffect } from 'react';
import type { CSSProperties } from 'react';
import { Heart, ChevronRight, Mail, Sparkles, Star } from 'lucide-react';

/* ─── Types ─── */
interface QuizContent {
  question: string;
  options: string[];
  photo: string;
  letter: string;
}

interface PetalStyle extends CSSProperties {
  left: string;
  top: string;
  animationDuration: string;
  animationDelay: string;
  transform: string;
  opacity: number;
}

/* ─── Google Fonts ─── */
const FontInjector: React.FC = () => {
  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);
  return null;
};

/* ─── All styles ─── */
const GlobalStyle: React.FC = () => (
  <style>{`
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    @keyframes drift {
      0%   { transform: translateY(0px) rotate(0deg) scale(1); opacity: 0.2; }
      33%  { transform: translateY(-30px) rotate(9deg) scale(1.08); opacity: 0.3; }
      66%  { transform: translateY(-15px) rotate(-6deg) scale(0.95); opacity: 0.22; }
      100% { transform: translateY(0px) rotate(0deg) scale(1); opacity: 0.2; }
    }
    @keyframes heartbeat {
      0%, 100% { transform: scale(1); }
      14%  { transform: scale(1.18); }
      28%  { transform: scale(1); }
      42%  { transform: scale(1.1); }
      56%  { transform: scale(1); }
    }
    @keyframes shimmer {
      0%   { background-position: -200% center; }
      100% { background-position:  200% center; }
    }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(28px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes scaleIn {
      from { opacity: 0; transform: scale(0.88); }
      to   { opacity: 1; transform: scale(1); }
    }
    @keyframes sparkle {
      0%, 100% { opacity: 0; transform: scale(0) rotate(0deg); }
      50%       { opacity: 1; transform: scale(1) rotate(180deg); }
    }
    @keyframes floatY {
      0%, 100% { transform: translateY(0px); }
      50%       { transform: translateY(-10px); }
    }
    @keyframes gradientShift {
      0%   { background-position: 0% 50%; }
      50%  { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    ::-webkit-scrollbar { display: none; }

    .lq-root {
      font-family: 'DM Sans', sans-serif;
      min-height: 100vh;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem 1rem;
      overflow: hidden;
      position: relative;
      background:
        radial-gradient(ellipse at 30% 20%, rgba(253,164,175,0.38) 0%, transparent 58%),
        radial-gradient(ellipse at 72% 78%, rgba(249,168,212,0.32) 0%, transparent 55%),
        radial-gradient(ellipse at 50% 50%, rgba(255,241,242,0.95) 0%, rgba(254,205,211,0.65) 100%);
      background-size: 400% 400%;
      animation: gradientShift 13s ease infinite;
    }

    .lq-petal {
      position: absolute;
      pointer-events: none;
      user-select: none;
      animation: drift linear infinite;
    }
    .lq-sparkle-wrap {
      position: absolute;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
    }
    .lq-sparkle-star {
      position: absolute;
      color: #fda4af;
    }

    .lq-card {
      position: relative;
      z-index: 10;
      width: 100%;
      max-width: 440px;
      background: rgba(255,255,255,0.55);
      backdrop-filter: blur(28px) saturate(1.9);
      -webkit-backdrop-filter: blur(28px) saturate(1.9);
      border: 1px solid rgba(255,255,255,0.72);
      border-radius: 2.6rem;
      box-shadow: 0 24px 60px rgba(190,24,93,0.12), 0 4px 20px rgba(0,0,0,0.06);
      padding: 2.5rem 2.2rem;
    }

    .lq-progress {
      display: flex;
      justify-content: center;
      gap: 0.5rem;
      margin-bottom: 2rem;
    }
    .lq-progress-track {
      position: relative;
      height: 4px;
      width: 52px;
      border-radius: 99px;
      background: rgba(253,164,175,0.3);
      overflow: hidden;
    }
    .lq-progress-fill {
      position: absolute;
      top: 0; bottom: 0; left: 0;
      border-radius: 99px;
      background: linear-gradient(90deg, #fb7185, #f472b6);
      transition: width 0.7s cubic-bezier(.22,1,.36,1);
    }

    .lq-start { text-align: center; animation: fadeUp 0.7s cubic-bezier(.22,1,.36,1) forwards; }
    .lq-heart-wrap { position: relative; display: inline-block; margin-bottom: 1.5rem; }
    .lq-heart-circle {
      width: 96px; height: 96px;
      border-radius: 50%;
      background: linear-gradient(135deg, rgba(255,228,234,0.9), rgba(249,168,212,0.5));
      display: flex; align-items: center; justify-content: center;
      margin: 0 auto;
      box-shadow: 0 8px 28px rgba(251,113,133,0.28), inset 0 2px 8px rgba(255,255,255,0.6);
    }
    .lq-heart-icon { animation: heartbeat 2.4s ease-in-out infinite; color: #e11d48; }
    .lq-sparkles-badge {
      position: absolute; top: -4px; right: -4px;
      animation: sparkle 2s ease-in-out infinite;
      color: #f472b6;
    }
    .lq-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 3.2rem;
      font-weight: 300;
      color: #4c0519;
      line-height: 1.12;
      letter-spacing: 0.02em;
      margin-bottom: 0.4rem;
    }
    .lq-title em { font-style: italic; font-weight: 600; color: #be185d; }
    .lq-subtitle {
      font-size: 0.7rem;
      font-weight: 300;
      color: rgba(190,24,93,0.65);
      letter-spacing: 0.2em;
      text-transform: uppercase;
      margin-bottom: 2.2rem;
    }

    .lq-divider { display: flex; align-items: center; gap: 0.75rem; margin: 1.2rem 0; opacity: 0.4; }
    .lq-divider-line { flex: 1; height: 1px; background: linear-gradient(90deg, transparent, #fda4af); }
    .lq-divider-line.right { background: linear-gradient(90deg, #fda4af, transparent); }

    .lq-btn-primary {
      position: relative;
      overflow: hidden;
      width: 100%;
      padding: 1rem 1.5rem;
      border: none;
      border-radius: 1.2rem;
      background: linear-gradient(135deg, #be185d 0%, #9f1239 55%, #be185d 100%);
      background-size: 200% auto;
      color: #fff;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.92rem;
      font-weight: 500;
      letter-spacing: 0.06em;
      cursor: pointer;
      transition: background-position 0.5s ease, transform 0.15s ease, box-shadow 0.3s ease;
    }
    .lq-btn-primary:hover {
      background-position: right center;
      transform: translateY(-2px);
      box-shadow: 0 18px 38px -8px rgba(190,24,93,0.52);
    }
    .lq-btn-primary:active { transform: translateY(0); }
    .lq-btn-primary::after {
      content: '';
      position: absolute; inset: 0;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.13) 50%, transparent);
      background-size: 200% 100%;
      animation: shimmer 3s linear infinite;
    }

    .lq-btn-option {
      width: 100%;
      padding: 1rem 1.1rem;
      border: 1.5px solid rgba(190,24,93,0.2);
      border-radius: 1rem;
      background: rgba(255,255,255,0.55);
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.875rem;
      font-weight: 300;
      color: #4c0519;
      transition: all 0.22s ease;
      text-align: left;
      margin-bottom: 0.75rem;
    }
    .lq-btn-option:hover {
      border-color: rgba(190,24,93,0.55);
      background: rgba(255,228,234,0.72);
      transform: translateX(4px);
    }
    .lq-btn-option:last-child { margin-bottom: 0; }
    .lq-option-left { display: flex; align-items: center; gap: 0.75rem; }
    .lq-option-badge {
      width: 28px; height: 28px;
      border-radius: 50%;
      background: rgba(255,241,242,0.9);
      border: 1px solid rgba(251,113,133,0.35);
      display: flex; align-items: center; justify-content: center;
      font-size: 0.7rem;
      font-weight: 500;
      color: #fb7185;
      flex-shrink: 0;
    }
    .lq-chevron { color: #fda4af; transition: color 0.2s, transform 0.2s; }
    .lq-btn-option:hover .lq-chevron { color: #be185d; transform: translateX(2px); }

    .lq-quiz { animation: fadeUp 0.65s cubic-bezier(.22,1,.36,1) forwards; }
    .lq-memory-label {
      font-size: 0.68rem;
      font-weight: 500;
      color: #fb7185;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      margin-bottom: 0.6rem;
    }
    .lq-question {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 1.9rem;
      font-weight: 600;
      color: #4c0519;
      line-height: 1.25;
      margin-bottom: 1.8rem;
    }

    .lq-reward { animation: scaleIn 0.6s cubic-bezier(.22,1,.36,1) forwards; }
    .lq-photo-frame { position: relative; border-radius: 18px; margin-bottom: 1.4rem; }
    .lq-photo-frame::before {
      content: '';
      position: absolute;
      inset: -2px;
      border-radius: 20px;
      background: linear-gradient(135deg, #fda4af, #f9a8d4, #e879f9, #fda4af);
      background-size: 300% 300%;
      animation: gradientShift 4s ease infinite;
      z-index: 0;
    }
    .lq-photo-frame img {
      position: relative;
      z-index: 1;
      width: 100%;
      height: 210px;
      object-fit: cover;
      border-radius: 18px;
      display: block;
      box-shadow: 0 8px 32px rgba(190,24,93,0.18);
    }
    .lq-letter {
      background: linear-gradient(135deg, rgba(255,241,242,0.97), rgba(255,228,234,0.92));
      border-left: 3px solid #fb7185;
      border-radius: 1rem;
      padding: 1.2rem 1.3rem;
      margin-bottom: 1.4rem;
    }
    .lq-letter-label { display: flex; align-items: center; gap: 0.4rem; margin-bottom: 0.7rem; }
    .lq-letter-label span {
      font-size: 0.65rem;
      font-weight: 500;
      color: #fb7185;
      letter-spacing: 0.2em;
      text-transform: uppercase;
    }
    .lq-letter-text {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 1.22rem;
      font-style: italic;
      font-weight: 300;
      color: #4c0519;
      line-height: 1.65;
    }

    .lq-final {
      text-align: center;
      animation: fadeUp 0.8s cubic-bezier(.22,1,.36,1) forwards;
      background: radial-gradient(ellipse at center, rgba(251,113,133,0.12) 0%, transparent 68%);
      padding: 1rem 0;
    }
    .lq-mail-wrap { display: inline-block; margin-bottom: 1.5rem; animation: floatY 3s ease-in-out infinite; }
    .lq-mail-circle {
      width: 80px; height: 80px;
      border-radius: 50%;
      background: linear-gradient(135deg, rgba(255,228,234,0.9), rgba(249,168,212,0.5));
      display: flex; align-items: center; justify-content: center;
      margin: 0 auto;
      box-shadow: 0 10px 32px rgba(251,113,133,0.25), inset 0 2px 8px rgba(255,255,255,0.6);
    }
    .lq-final-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 2.8rem;
      font-weight: 300;
      color: #4c0519;
      line-height: 1.12;
      letter-spacing: 0.02em;
      margin-bottom: 0.3rem;
    }
    .lq-final-title em { font-style: italic; font-weight: 600; color: #be185d; }
    .lq-final-letter {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 1.15rem;
      font-style: italic;
      font-weight: 300;
      color: #9f1239;
      line-height: 1.7;
      margin: 0.5rem 0 1.8rem;
      padding: 0 0.5rem;
    }
    .lq-anniversary {
      display: inline-block;
      background: linear-gradient(135deg, rgba(255,228,234,0.9), rgba(249,168,212,0.4));
      border: 1px solid rgba(251,113,133,0.3);
      border-radius: 99px;
      padding: 0.65rem 1.6rem;
      box-shadow: 0 4px 18px rgba(251,113,133,0.15);
    }
    .lq-anniversary span {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 1.15rem;
      font-weight: 600;
      color: #be185d;
      letter-spacing: 0.04em;
    }
    .lq-made-with {
      margin-top: 1.5rem;
      font-size: 0.65rem;
      color: rgba(253,164,175,0.7);
      letter-spacing: 0.22em;
      text-transform: uppercase;
      font-weight: 300;
    }
  `}</style>
);

/* ─── Petal ─── */
const Petal: React.FC<{ style: PetalStyle }> = ({ style }) => (
  <div className="lq-petal" style={style}>
    <svg width="20" height="26" viewBox="0 0 20 26" fill="none">
      <ellipse cx="10" cy="13" rx="7" ry="12" fill="rgba(251,113,133,0.5)" transform="rotate(-15 10 13)" />
    </svg>
  </div>
);

const FloatingPetals: React.FC = () => {
  const petals: PetalStyle[] = Array.from({ length: 20 }, (_, i) => ({
    left: `${(i * 5.2 + 2) % 100}%`,
    top: `${(i * 7.1 + 4) % 100}%`,
    animationDuration: `${14 + (i % 5) * 4}s`,
    animationDelay: `${(i * 1.1) % 9}s`,
    transform: `rotate(${i * 18}deg)`,
    opacity: 0.2,
  }));
  return <>{petals.map((s, i) => <Petal key={i} style={s} />)}</>;
};

const SparkleBurst: React.FC = () => (
  <div className="lq-sparkle-wrap">
    {Array.from({ length: 9 }, (_, i) => (
      <Star
        key={i}
        size={9}
        className="lq-sparkle-star"
        style={{
          left: `${8 + i * 10}%`,
          top: `${18 + (i % 4) * 22}%`,
          animation: `sparkle ${1.4 + i * 0.28}s ease-in-out ${i * 0.18}s infinite`,
          opacity: 0,
        }}
        fill="currentColor"
      />
    ))}
  </div>
);

const OrnateDivider: React.FC = () => (
  <div className="lq-divider">
    <div className="lq-divider-line" />
    <Heart size={9} fill="#fb7185" color="#fb7185" />
    <div className="lq-divider-line right" />
  </div>
);

/* ─── Main ─── */
const LoveQuiz: React.FC = () => {
  const [step, setStep] = useState<number>(0);
  const [showReward, setShowReward] = useState<boolean>(false);
  const [animKey, setAnimKey] = useState<number>(0);

  const content: QuizContent[] = [
    {
      question: 'Do you remember where we had our first Goa photo shoot together?',
      options: ['in Villa', 'in restaurant', 'on the beach'],
      photo: 'img1.jpeg',
      letter: "I still remember those beautiful days and I just wanna stare 'my life' like this for the rest of my life.",
    },
    {
      question: "You remember when we went to the temple together for the first time?",
      options: ['Basant Panchami', 'Shiv Ratri', 'Makar Sankranti'],
      photo: 'img3.jpeg',
      letter: "I still remeber that day... the way we were ignoring whole croud and just focussing on each other in temple. It felt something divine.",
    },
    {
      question: "Do you know what made me like Palolam Beach?",
      options: ['Waves', 'Sunset', 'My Jaya'],
      photo: 'img4.jpeg',
      letter: "It doesn't matter where I am if I am with you I'll love that place.",
    },
  ];

  const advance = (): void => {
    setShowReward(false);
    setAnimKey((k) => k + 1);
    setStep((s) => s + 1);
  };

  const choose = (): void => {
    setTimeout(() => setShowReward(true), 260);
  };

  const cur: QuizContent | undefined = content[step - 1];

  return (
    <>
      <FontInjector />
      <GlobalStyle />
      <div className="lq-root">
        <FloatingPetals />
        <SparkleBurst />

        <div className="lq-card">

          {/* Progress */}
          {step >= 1 && step <= 3 && (
            <div className="lq-progress">
              {[1, 2, 3].map((i) => (
                <div key={i} className="lq-progress-track">
                  <div className="lq-progress-fill" style={{ width: step >= i ? '100%' : '0%' }} />
                </div>
              ))}
            </div>
          )}

          {/* Step 0 */}
          {step === 0 && (
            <div className="lq-start">
              <div className="lq-heart-wrap">
                <div className="lq-heart-circle">
                  <Heart size={44} fill="#e11d48" className="lq-heart-icon" />
                </div>
                <Sparkles size={17} className="lq-sparkles-badge" fill="currentColor" />
              </div>
              <h1 className="lq-title">The Memory<br /><em>Vault</em></h1>
              <OrnateDivider />
              <p className="lq-subtitle">Three questions · Three memories · One surprise</p>
              <button className="lq-btn-primary" onClick={() => setStep(1)}>
                ✦ Unlock the First Memory ✦
              </button>
            </div>
          )}

          {/* Steps 1–3 Quiz */}
          {step >= 1 && step <= 3 && !showReward && cur && (
            <div key={`q-${step}-${animKey}`} className="lq-quiz">
              <p className="lq-memory-label">Memory {step} of 3</p>
              <h2 className="lq-question">{cur.question}</h2>
              {cur.options.map((opt, i) => (
                <button key={i} className="lq-btn-option" onClick={choose}>
                  <span className="lq-option-left">
                    <span className="lq-option-badge">{String.fromCharCode(65 + i)}</span>
                    <span>{opt}</span>
                  </span>
                  <ChevronRight size={15} className="lq-chevron" />
                </button>
              ))}
            </div>
          )}

          {/* Steps 1–3 Reward */}
          {step >= 1 && step <= 3 && showReward && cur && (
            <div key={`r-${step}`} className="lq-reward">
              <div className="lq-photo-frame">
                <img src={cur.photo} alt="Our moment" />
              </div>
              <div className="lq-letter">
                <div className="lq-letter-label">
                  <Heart size={12} fill="#fb7185" color="#fb7185" />
                  <span>A Note for You</span>
                </div>
                <p className="lq-letter-text">"{cur.letter}"</p>
              </div>
              <button className="lq-btn-primary" onClick={advance}>
                {step === 3 ? '✦ Read the Final Letter ✦' : 'Continue Our Story →'}
              </button>
            </div>
          )}

          {/* Step 4 Final */}
          {step === 4 && (
            <div className="lq-final">
              <div className="lq-mail-wrap">
                <div className="lq-mail-circle">
                  <Mail size={34} color="#be185d" />
                </div>
              </div>
              <h2 className="lq-final-title">You're My<br /><em>Forever</em></h2>
              <OrnateDivider />
              <p className="lq-final-letter">
                "Before you, I didn't know that love could feel like coming home. You are the calm in my chaos, the warmth in my winters, the one face I search for in every crowded room. Thank you for choosing me — every single day. I don't just love you. I am better because of you."
              </p>
              <div className="lq-anniversary">
                <span>❤️ From Your Nonchalant ❤️</span>
              </div>
              <p className="lq-made-with">Made with love, just for you</p>
            </div>
          )}

        </div>
      </div>
    </>
  );
};

export default LoveQuiz;