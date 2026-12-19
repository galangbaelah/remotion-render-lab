import React from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Logo: React.FC<{scale: number}> = ({scale}) => (
  <svg width="520" height="520" viewBox="0 0 520 520" style={{transform: `scale(${scale})`, filter: 'drop-shadow(0 28px 42px rgba(0,0,0,.45))'}}>
    <defs>
      <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFE9A8" />
        <stop offset="45%" stopColor="#F5B841" />
        <stop offset="100%" stopColor="#B95E00" />
      </linearGradient>
      <linearGradient id="pink" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFB1D6" />
        <stop offset="55%" stopColor="#EC4899" />
        <stop offset="100%" stopColor="#9D174D" />
      </linearGradient>
      <radialGradient id="shine" cx="35%" cy="25%" r="65%">
        <stop offset="0%" stopColor="white" stopOpacity=".85" />
        <stop offset="45%" stopColor="white" stopOpacity=".12" />
        <stop offset="100%" stopColor="white" stopOpacity="0" />
      </radialGradient>
    </defs>
    <path d="M260 62c-92 0-166 70-166 164 0 58 27 96 48 132 17 29 25 48 25 76h186c0-28 8-47 25-76 21-36 48-74 48-132 0-94-74-164-166-164z" fill="url(#gold)" stroke="#FFF1C2" strokeWidth="10" />
    <path d="M260 62c-92 0-166 70-166 164 0 58 27 96 48 132 17 29 25 48 25 76h186c0-28 8-47 25-76 21-36 48-74 48-132 0-94-74-164-166-164z" fill="url(#shine)" />
    <path d="M292 116 176 300h82l-34 112 140-202h-88l42-94z" fill="url(#pink)" stroke="#FFE4F1" strokeWidth="9" strokeLinejoin="round" />
    <circle cx="260" cy="472" r="34" fill="url(#pink)" stroke="#FFE4F1" strokeWidth="8" />
    <ellipse cx="190" cy="150" rx="82" ry="42" fill="white" opacity=".38" transform="rotate(-24 190 150)" />
  </svg>
);

export const Promo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const logoIn = spring({frame, fps, config: {damping: 13, stiffness: 120}});
  const questionOpacity = interpolate(frame, [70, 100, 260, 286], [0, 1, 1, 0], clamp);
  const answerScale = spring({frame: frame - 276, fps, config: {damping: 10, stiffness: 180}});
  const answerOpacity = interpolate(frame, [276, 288, 390, 414], [0, 1, 1, 0], clamp);
  const lockupOpacity = interpolate(frame, [398, 428], [0, 1], clamp);
  const logoY = interpolate(frame, [0, 70, 398, 440], [120, 0, 0, -170], clamp);
  const logoScale = interpolate(frame, [0, 70, 398, 440], [0.55, 1, 1, 0.72], clamp) * (0.75 + logoIn * 0.25);

  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 28%, #3B1530 0%, #110B14 58%, #070409 100%)', color: 'white', fontFamily: 'Arial Black, Arial, sans-serif', overflow: 'hidden'}}>
      <Audio src={staticFile('audio.wav')} />
      <div style={{position: 'absolute', width: 900, height: 900, borderRadius: '50%', background: 'rgba(236,72,153,.18)', filter: 'blur(90px)', left: 90, top: 160}} />
      <div style={{position: 'absolute', width: 760, height: 760, borderRadius: '50%', background: 'rgba(245,184,65,.16)', filter: 'blur(100px)', right: -180, bottom: 180}} />
      <div style={{position: 'absolute', top: 250, width: '100%', display: 'flex', justifyContent: 'center', transform: `translateY(${logoY}px)`}}>
        <Logo scale={logoScale} />
      </div>
      <div style={{position: 'absolute', top: 900, width: '100%', textAlign: 'center', opacity: questionOpacity, padding: '0 70px', boxSizing: 'border-box'}}>
        <div style={{fontSize: 42, letterSpacing: 8, color: '#F5B841'}}>SOAL KILAT</div>
        <div style={{fontSize: 92, lineHeight: 1.08, marginTop: 28, textShadow: '0 8px 0 rgba(0,0,0,.35)'}}>Ibu kota Jepang?</div>
      </div>
      <div style={{position: 'absolute', top: 930, width: '100%', textAlign: 'center', opacity: answerOpacity, transform: `scale(${0.6 + answerScale * 0.4}) rotate(-3deg)`}}>
        <div style={{fontSize: 170, color: '#F5B841', textShadow: '0 10px 0 #9D174D, 0 24px 44px rgba(0,0,0,.5)'}}>TOKYO</div>
        <div style={{fontSize: 54, color: '#FFB1D6', letterSpacing: 6}}>BENAR!</div>
      </div>
      <div style={{position: 'absolute', bottom: 300, width: '100%', textAlign: 'center', opacity: lockupOpacity, padding: '0 60px', boxSizing: 'border-box'}}>
        <div style={{fontSize: 96, lineHeight: 1.02, textShadow: '0 8px 0 rgba(0,0,0,.4)'}}>CERDAS<br />CERMAT AI</div>
        <div style={{display: 'inline-block', marginTop: 42, padding: '22px 42px', borderRadius: 999, background: 'linear-gradient(135deg,#EC4899,#9D174D)', fontSize: 44, boxShadow: '0 18px 38px rgba(0,0,0,.4)'}}>Jawab kilat akurat</div>
      </div>
    </AbsoluteFill>
  );
};
