import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import pic1 from '../assets/pic1.jpg';
import pic2 from '../assets/pic2.jpg';
import pic3 from '../assets/pic3.jpg';
import pic4 from '../assets/pic4.jpg';
import pic5 from '../assets/pic5.JPG';
import pic6 from '../assets/pic6.JPG';

// ─── Tokens ──────────────────────────────────────────────────────
const PAPER = '#ECE3D2';
const PAPER2 = '#F5EEDF';
const PAPER3 = '#E2D6BD';
const INK = '#15110E';
const INK2 = '#2A241D';
const INK3 = '#5A5247';
const RULE = '#262220';
const PENCIL = '#2A2A35';

const TINT = {
  bath:  '#D6AFA7',
  wash:  '#B8C2A2',
  dry:   '#8FB1AB',
  ready: '#E9E0CD',
};
const TINT_EDGE = {
  bath:  '#9A7A72',
  wash:  '#84905F',
  dry:   '#587A77',
  ready: '#B8AF98',
};

// ─── Atoms ───────────────────────────────────────────────────────
function CheezWordmark({ size = 84, color = INK }) {
  return (
    <div style={{ position: 'relative', display: 'inline-block', lineHeight: 0 }}>
      <span style={{ fontFamily: 'var(--font-display)', fontSize: size, lineHeight: 0.95, letterSpacing: '-0.02em', color, fontWeight: 400 }}>Cheez</span>
      <span style={{ position: 'absolute', width: size*0.13, height: size*0.13, borderRadius: '50%', background: color, left: size*1.51, top: size*0.58 }}/>
      <span style={{ position: 'absolute', width: size*0.13, height: size*0.13, borderRadius: '50%', background: color, left: size*2.05, top: size*0.58 }}/>
    </div>
  );
}

const SCHEMES = {
  a: { bg: 'linear-gradient(140deg,#2A241D 0%,#5A5247 50%,#D4CDBC 100%)', subj: { top: '55%', left: '30%' } },
  b: { bg: 'linear-gradient(180deg,#15110E 0%,#5A5247 60%,#B6AE9F 100%)', subj: { top: '50%', left: '50%' } },
  c: { bg: 'linear-gradient(160deg,#5A5247 0%,#8E867A 50%,#ECE3D2 100%)', subj: { top: '60%', left: '38%' } },
  d: { bg: 'linear-gradient(110deg,#15110E 0%,#2A241D 35%,#8E867A 100%)', subj: { top: '52%', left: '60%' } },
  e: { bg: 'linear-gradient(180deg,#8E867A 0%,#D4CDBC 60%,#F5EEDF 100%)', subj: { top: '45%', left: '40%' } },
};
const GRAIN = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='2'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.85'/></svg>\")";
const CARDBOARD = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='1.4' numOctaves='2'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")";

function FakePhoto({ scheme = 'a', blur = 0 }) {
  const s = SCHEMES[scheme] || SCHEMES.a;
  return (
    <div style={{ position: 'absolute', inset: 0, background: s.bg, filter: blur ? `blur(${blur}px)` : undefined, transition: 'filter 200ms' }}>
      <div style={{ position: 'absolute', top: s.subj.top, left: s.subj.left, width: '14%', aspectRatio: '0.8', borderRadius: '50% 50% 40% 40%', background: '#15110E', opacity: 0.55, filter: 'blur(2px)' }}/>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.28, mixBlendMode: 'overlay', backgroundImage: GRAIN }}/>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 55%, transparent 50%, rgba(0,0,0,0.45) 100%)' }}/>
    </div>
  );
}

function Pill({ children, kind = 'primary', size = 'md', onClick, style = {} }) {
  const kinds = {
    primary:   { background: INK, color: PAPER2, border: 'none' },
    secondary: { background: 'transparent', color: INK, border: `1px solid ${INK}` },
    ghost:     { background: 'transparent', color: INK2, border: 'none' },
    light:     { background: PAPER2, color: INK, border: `1px solid ${RULE}` },
  };
  const sizes = { sm: { padding: '7px 14px', fontSize: 12 }, md: { padding: '11px 20px', fontSize: 13 } };
  return (
    <button onClick={onClick}
      onMouseDown={e => e.currentTarget.style.transform = 'scale(0.96)'}
      onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
      style={{
        borderRadius: 2, fontFamily: 'var(--sans)', fontWeight: 600,
        letterSpacing: '0.16em', textTransform: 'uppercase', cursor: 'pointer',
        transition: 'transform 140ms var(--ease-soft)',
        ...kinds[kind], ...sizes[size], ...style,
      }}>{children}</button>
  );
}

function Quota({ left = 6, total = 6, dark = false }) {
  return (
    <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{
          width: 14, height: 10,
          border: `1px solid ${dark ? PAPER2 : INK}`,
          background: i < left ? (dark ? PAPER2 : INK) : 'transparent',
          boxSizing: 'border-box',
        }}/>
      ))}
    </div>
  );
}

// ─── iOS device frame ────────────────────────────────────────────
function StatusBar({ dark = false }) {
  const c = dark ? PAPER2 : INK;
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 32px 0', position: 'absolute', top: 0, left: 0, right: 0, zIndex: 20 }}>
      <span style={{ font: '590 15px var(--sans)', color: c }}>9:41</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <svg width="17" height="11" viewBox="0 0 17 11">
          <rect x="0" y="7" width="3" height="4" rx="0.5" fill={c}/>
          <rect x="4.5" y="5" width="3" height="6" rx="0.5" fill={c}/>
          <rect x="9" y="2.5" width="3" height="8.5" rx="0.5" fill={c}/>
          <rect x="13.5" y="0" width="3" height="11" rx="0.5" fill={c}/>
        </svg>
        <svg width="24" height="11" viewBox="0 0 24 11">
          <rect x="0.5" y="0.5" width="20" height="10" rx="3" stroke={c} strokeOpacity="0.4" fill="none"/>
          <rect x="2" y="2" width="17" height="7" rx="1.5" fill={c}/>
        </svg>
      </div>
    </div>
  );
}

function IOSDevice({ children, dark = false }) {
  return (
    <div 
      className="mx-auto"
      style={{
        width: '100%', maxWidth: 390, height: 800, borderRadius: 48, overflow: 'hidden',
        position: 'relative', background: dark ? '#000' : PAPER,
        boxShadow: '0 40px 80px rgba(0,0,0,0.45), 0 0 0 1px rgba(0,0,0,0.4), 0 0 0 9px #15110E, 0 0 0 10px #2A241D',
        fontFamily: 'var(--sans)',
      }}>
      <div style={{ position: 'absolute', top: 9, left: '50%', transform: 'translateX(-50%)', width: 110, height: 32, borderRadius: 24, background: '#000', zIndex: 50 }}/>
      <StatusBar dark={dark}/>
      <div style={{ width: '100%', height: '100%', position: 'relative' }}>{children}</div>
      <div style={{ position: 'absolute', bottom: 8, left: 0, right: 0, display: 'flex', justifyContent: 'center', pointerEvents: 'none', zIndex: 60 }}>
        <div style={{ width: 130, height: 5, borderRadius: 100, background: dark ? 'rgba(255,255,255,0.6)' : 'rgba(21,17,14,0.4)' }}/>
      </div>
    </div>
  );
}

// ─── CarouselDial — fixed-circle viewport, sliding wheel ─────────
function CarouselDial({ label, values, v, onChange, activeColor }) {
  const ITEM_W = 56;
  const CIRCLE = 56;

  const containerRef = useRef(null);
  const dragRef = useRef(null);
  const [dragDx, setDragDx] = useState(0);
  const [dragging, setDragging] = useState(false);

  const baseOffset = -v * ITEM_W;
  const liveOffset = baseOffset + dragDx;

  const onPointerDown = (e) => {
    const c = containerRef.current; if (!c) return;
    dragRef.current = { startX: e.clientX, pointerId: e.pointerId, moved: false };
    setDragging(true);
    try { c.setPointerCapture(e.pointerId); } catch (_) {}
  };
  const onPointerMove = (e) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 3) dragRef.current.moved = true;
    setDragDx(dx);
  };
  const endDrag = (e) => {
    if (!dragRef.current) return;
    const dx = dragDx;
    const c = containerRef.current;
    try { c && c.releasePointerCapture(dragRef.current.pointerId); } catch (_) {}
    dragRef.current = null;
    setDragging(false);
    const steps = Math.round(-dx / ITEM_W);
    const next = Math.max(0, Math.min(values.length - 1, v + steps));
    setDragDx(0);
    if (next !== v) onChange(next);
  };

  const onItemClick = (i) => {
    if (dragRef.current && dragRef.current.moved) return;
    if (i !== v) onChange(i);
  };

  const trackTransition = dragging ? 'none' : 'transform 0.2s ease-out';

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <div style={{ font: '600 10px var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.28em', color: INK, textAlign: 'center', marginBottom: 4 }}>{label}</div>
      <div
        ref={containerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        style={{ position: 'relative', height: 72, overflow: 'hidden', cursor: 'grab', touchAction: 'pan-y', userSelect: 'none' }}
      >
        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          width: CIRCLE, height: CIRCLE, borderRadius: '50%',
          background: activeColor, zIndex: 1, pointerEvents: 'none',
        }}/>
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          display: 'flex', alignItems: 'center',
          transform: `translate(calc(-50% + ${liveOffset}px), -50%)`,
          transition: trackTransition, zIndex: 2,
        }}>
          {values.map((val, i) => {
            const active = i === v && !dragging;
            return (
              <button
                key={val} type="button" onClick={() => onItemClick(i)}
                style={{
                  flex: '0 0 auto', width: ITEM_W, height: CIRCLE,
                  background: 'transparent',
                  color: active ? '#FFFFFF' : INK2,
                  opacity: active ? 1 : 0.40,
                  border: 0, padding: 0, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-mono)', fontWeight: 600,
                  fontSize: active ? 15 : 12, letterSpacing: '0.02em',
                  transition: 'color 0.2s ease-out, opacity 0.2s ease-out, font-size 0.2s ease-out',
                  boxShadow: 'none', outline: 'none',
                }}
              >{val}</button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── SlideMount ───────────────────────────────────────────────────
function SlideMount({ photo, blur = 0, state = 'ready', onClick, onMouseDown, onMouseUp, onMouseLeave, onMouseMove, progress = 0, gestureLabel, style = {} }) {
  const a = photo.annot || {};
  const tint = TINT[state] || TINT.ready;
  const tintEdge = TINT_EDGE[state] || TINT_EDGE.ready;
  return (
    <div
      onClick={onClick} onMouseDown={onMouseDown} onMouseUp={onMouseUp}
      onMouseLeave={onMouseLeave} onMouseMove={onMouseMove}
      style={{
        width: '100%', aspectRatio: '1/1', background: tint, borderRadius: 11,
        boxShadow:
          `inset 0 0 0 1px ${tintEdge}, ` +
          'inset 0 1px 0 rgba(255,255,255,0.45), ' +
          'inset 0 -1px 0 rgba(0,0,0,0.10), ' +
          '0 1px 0 rgba(0,0,0,0.35), 0 4px 10px rgba(0,0,0,0.42)',
        position: 'relative', fontFamily: 'var(--font-mono)',
        cursor: onClick || onMouseDown ? 'pointer' : 'default',
        transition: 'background 400ms var(--ease-soft), box-shadow 400ms var(--ease-soft)',
        userSelect: 'none', ...style,
      }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.32, pointerEvents: 'none', mixBlendMode: 'multiply', borderRadius: 11, overflow: 'hidden', backgroundImage: CARDBOARD }}/>
      <div style={{
        position: 'absolute', top: '30%', left: '18%', right: '18%',
        aspectRatio: '3/2', overflow: 'hidden', background: '#0E0B09',
        boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.85), inset 0 2px 4px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.18)',
      }}>
        <FakePhoto scheme={photo.scheme} blur={blur}/>
        {progress > 0.02 && (
          <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(90deg, rgba(255,255,255,0.18) ${progress*100}%, transparent ${progress*100}%)`, transition: 'background 80ms linear' }}/>
        )}
      </div>
      {a.date && (<div style={{ position: 'absolute', left: '10%', bottom: '9%', font: '500 6.2px var(--font-mono)', color: INK, letterSpacing: '0.04em', whiteSpace: 'nowrap', opacity: 0.78 }}>{a.date}</div>)}
      {a.location && (<div style={{ position: 'absolute', right: '10%', bottom: '9%', font: '500 6.2px var(--font-mono)', color: INK, letterSpacing: '0.04em', whiteSpace: 'nowrap', opacity: 0.78 }}>{a.location}</div>)}
      {gestureLabel && (
        <div style={{ position: 'absolute', top: '70%', left: '50%', transform: 'translateX(-50%)', font: '500 6px var(--font-mono)', color: '#fff', letterSpacing: '0.1em', textTransform: 'uppercase', background: 'rgba(0,0,0,0.6)', padding: '2px 6px', borderRadius: 2, pointerEvents: 'none', whiteSpace: 'nowrap' }}>{gestureLabel}</div>
      )}
    </div>
  );
}

// ─── Seed ─────────────────────────────────────────────────────────
const LOCATIONS = ['Jerusalem','Tel-Aviv','Jaffa','Haifa','Eilat','Nazareth','Akko','Tzfat','Holon','Ramla','Lod','Hebron'];
function annotateNew(idx, captionFallback) {
  const d = 1 + ((idx*5)%28); const m = 1 + ((idx*3)%12);
  return { date: `${m}.${d}.26`, location: LOCATIONS[idx % LOCATIONS.length], caption: captionFallback };
}
function seedPhotos() {
  const seeds = [
    { id:1, stage:'bath',  scheme:'a', caption:'rooftop' },
    { id:2, stage:'wash',  scheme:'d', caption:'jaffa pier' },
    { id:3, stage:'dry',   scheme:'a', caption:'mom' },
    { id:4, stage:'ready', scheme:'b', caption:'kite' },
    { id:5, stage:'bath',  scheme:'b', caption:'allenby' },
    { id:6, stage:'dry',   scheme:'c', caption:'window' },
    { id:7, stage:'wash',  scheme:'e', caption:'kiosk' },
    { id:8, stage:'ready', scheme:'d', caption:'shadow' },
    { id:9, stage:'bath',  scheme:'c', caption:'old port' },
    { id:10,stage:'wash',  scheme:'a', caption:'market' },
    { id:11,stage:'dry',   scheme:'b', caption:'staircase' },
    { id:12,stage:'ready', scheme:'e', caption:'sea' },
  ];
  return seeds.map((s,i) => ({ ...s, revealed: false, annot: annotateNew(i+1, s.caption) }));
}

// ─── 01 Splash ────────────────────────────────────────────────────
function Splash({ onDone }) {
  return (
    <div 
      onClick={onDone}
      className="w-full h-full bg-[#E9DCCB] flex flex-col items-center justify-center relative cursor-pointer transition-colors duration-500"
    >
      <div className="flex items-center justify-center w-full px-8">
        <div className="overflow-hidden w-[260px] h-[160px] flex items-center justify-center rounded-xl animate-[fadeIn_600ms_var(--ease-soft)_both]">
           <img src="/assets/opening.gif" alt="Cheez" className="w-[340px] max-w-none block" />
        </div>
      </div>


    </div>
  );
}

// ─── 02 Camera ────────────────────────────────────────────────────
const APERTURE_VALUES = ['f/2.0','f/2.8','f/4.0','f/5.6','f/8.0','f/11','f/16'];
const FOCUS_VALUES = ['0.3m','0.5m','1m','3m','∞'];

function Camera({ onShoot, onGallery, quotaLeft = 6 }) {
  const [aperture, setAperture] = useState(3);
  const [exposure, setExposure] = useState(3);
  const [listening, setListening] = useState(false);
  const [flash, setFlash] = useState(false);
  const audioRef = useRef(null);
  const lightLevel = (exposure-2)*14 + (3-aperture)*9;
  const baseLum = 0.4 + Math.max(-0.35, Math.min(0.35, lightLevel/100));

  const triggerCapture = () => {
    if (quotaLeft <= 0 || listening) return;
    setListening(true);
    
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
    }

    setTimeout(() => { 
      setFlash(true); 
      setTimeout(() => { 
        setFlash(false); 
        setListening(false); 
        onShoot && onShoot(); 
      }, 80); 
    }, 950);
  };

  return (
    <div style={{ width: '100%', height: '100%', background: '#EBE1D1', color: INK, paddingTop: 56, display: 'flex', flexDirection: 'column', position: 'relative', fontFamily: 'var(--sans)' }}>
      <audio ref={audioRef} src="/cheez-audio.m4a" style={{ display: 'none' }} />
      <div style={{ padding: '12px 22px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span style={{ font: '500 11px var(--font-serif)', fontStyle: 'italic', color: INK3 }}>§ ii</span>
          <span style={{ font: '600 12px var(--font-serif)', textTransform: 'uppercase', letterSpacing: '0.18em', color: INK }}>exposure</span>
        </div>
        <div onClick={onGallery} style={{ display: 'flex', flexDirection: 'column', gap: 3, padding: '6px 4px', cursor: 'pointer' }}>
          <div style={{ width: 18, height: 1, background: INK }}/>
          <div style={{ width: 18, height: 1, background: INK }}/>
          <div style={{ width: 18, height: 1, background: INK }}/>
        </div>
      </div>
      <div style={{ margin: '4px 22px 0', borderBottom: `1px solid ${RULE}` }}/>
      <div style={{ padding: '10px 22px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ font: '600 9px var(--sans) ', textTransform: 'uppercase', letterSpacing: '0.22em', color: INK3 }}>roll · today</div>
          <div style={{ font: '500 12px var(--font-mono)', color: INK, marginTop: 2, letterSpacing: '0.04em' }}>{quotaLeft}/6 frames</div>
        </div>
        <Quota left={quotaLeft}/>
      </div>
      <div style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 24px' }}>
        <div style={{ font: '500 10px var(--font-serif)', fontStyle: 'italic', color: INK3, letterSpacing: '0.04em', alignSelf: 'flex-start', marginBottom: 8 }}>say cheez</div>
        <div 
          onClick={triggerCapture}
          style={{ 
            position: 'relative', width: '100%', maxWidth: 280, aspectRatio: '1.6', 
            background: '#0F0C0A', border: `1px solid ${INK}`, 
            boxShadow: '0 6px 16px rgba(21,17,14,0.18), inset 0 0 26px rgba(0,0,0,0.7)', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', 
            overflow: 'hidden', cursor: quotaLeft > 0 && !listening ? 'pointer' : 'default'
          }}
        >
          <div style={{ width: 140, height: 86, borderRadius: 2, background: 'rgba(245,238,223,0.04)', border: '1px solid rgba(245,238,223,0.32)', boxShadow: 'inset 0 0 18px rgba(0,0,0,0.6)', overflow: 'hidden', position: 'relative' }}>
            <div style={{ position: 'absolute', inset: -8, transform: 'rotate(180deg)', filter: `blur(3px) brightness(${baseLum+0.4})`, background: 'linear-gradient(180deg, #2A241D 0%, #5A5247 40%, #B6AE9F 70%, #ECE3D2 100%)', transition: 'filter 220ms var(--ease-soft)' }}>
              <div style={{ position: 'absolute', top: '55%', left: '28%', width: 22, height: 28, borderRadius: '50% 50% 40% 40%', background: '#15110E', opacity: 0.6 }}/>
              <div style={{ position: 'absolute', top: '57%', left: '54%', width: 19, height: 24, borderRadius: '50% 50% 40% 40%', background: '#15110E', opacity: 0.6 }}/>
            </div>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
              <div style={{ width: 1, height: 12, background: 'rgba(245,238,223,0.5)' }}/>
              <div style={{ position: 'absolute', width: 12, height: 1, background: 'rgba(245,238,223,0.5)' }}/>
            </div>
            {flash && <div style={{ position: 'absolute', inset: 0, background: '#fff', animation: 'flash 80ms linear forwards' }}/>}
          </div>
          <div style={{ position: 'absolute', top: 8, left: 10, font: '500 7px var(--font-mono)', color: 'rgba(245,238,223,0.6)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>VIEWFINDER</div>
          <div style={{ position: 'absolute', top: 8, right: 10, font: '500 7px var(--font-mono)', color: 'rgba(245,238,223,0.6)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>4.2×3.5mm</div>
        </div>
        <div style={{ alignSelf: 'flex-end', display: 'flex', alignItems: 'center', gap: 8, marginTop: 10 }}>
          <span style={{ font: '500 14px var(--font-hand)', color: INK2 }}>adjust exposure</span>
          <svg width="40" height="14" viewBox="0 0 40 14"><path d="M2 7 q 18 6 34 0" stroke={INK2} strokeWidth="1" fill="none"/><path d="M30 4 L36 7 L30 10" stroke={INK2} strokeWidth="1" fill="none"/></svg>
        </div>
      </div>
      <div style={{ padding: '4px 0 0', display: 'flex', flexDirection: 'column', gap: 6 }}>
        <CarouselDial label="APERTURE" values={APERTURE_VALUES} v={aperture} onChange={setAperture} activeColor="#608E81"/>
        <CarouselDial label="FOCUS"    values={FOCUS_VALUES}    v={exposure} onChange={setExposure} activeColor="#C28938"/>
      </div>
      <div className="flex-1" />

    </div>
  );
}

// ─── 03 Darkroom ──────────────────────────────────────────────────
const STATE_ORDER = ['bath','wash','dry','ready'];
const GESTURE = {
  bath:  { kind:'hold',  target:3000, blur:7 },
  wash:  { kind:'taps',  target:5,    blur:4 },
  dry:   { kind:'scrub', target:4000, blur:2 },
  ready: { kind:'click', target:1,    blur:0 },
};

function DevelopingSlide({ photo, onAdvance, onOpen }) {
  const [progress, setProgress] = useState(0);
  const [tapCount, setTapCount] = useState(0);
  const tapTimer = useRef(null), holdTimer = useRef(null);
  const scrubLastT = useRef(0), scrubAccum = useRef(0), scrubDecayInt = useRef(null);
  const gesture = GESTURE[photo.stage];

  const finishAdvance = () => {
    setProgress(1);
    setTimeout(() => {
      setProgress(0); setTapCount(0); scrubAccum.current = 0;
      if (photo.stage === 'ready') onOpen(photo.id); else onAdvance(photo.id);
    }, 280);
  };

  const onHoldStart = () => {
    if (gesture.kind !== 'hold') return;
    const start = Date.now();
    holdTimer.current = setInterval(() => {
      const p = Math.min(1, (Date.now()-start)/gesture.target);
      setProgress(p);
      if (p >= 1) { clearInterval(holdTimer.current); finishAdvance(); }
    }, 50);
  };
  const onHoldEnd = () => {
    if (gesture.kind !== 'hold') return;
    clearInterval(holdTimer.current); setProgress(0);
  };
  const onTap = () => {
    if (gesture.kind === 'click') { finishAdvance(); return; }
    if (gesture.kind !== 'taps') return;
    setTapCount(c => {
      const next = c + 1;
      clearTimeout(tapTimer.current);
      if (next >= gesture.target) { finishAdvance(); return 0; }
      tapTimer.current = setTimeout(() => setTapCount(0), 2000);
      setProgress(next/gesture.target);
      return next;
    });
  };
  const onScrubMove = () => {
    if (gesture.kind !== 'scrub') return;
    const t = Date.now();
    if (scrubLastT.current && t - scrubLastT.current < 200) {
      scrubAccum.current = Math.min(gesture.target, scrubAccum.current + (t - scrubLastT.current));
      setProgress(scrubAccum.current/gesture.target);
      if (scrubAccum.current >= gesture.target) finishAdvance();
    }
    scrubLastT.current = t;
    clearInterval(scrubDecayInt.current);
    scrubDecayInt.current = setInterval(() => {
      if (Date.now() - scrubLastT.current > 250) {
        scrubAccum.current = Math.max(0, scrubAccum.current - 80);
        setProgress(scrubAccum.current/gesture.target);
        if (scrubAccum.current === 0) clearInterval(scrubDecayInt.current);
      }
    }, 100);
  };
  useEffect(() => () => { clearInterval(holdTimer.current); clearTimeout(tapTimer.current); clearInterval(scrubDecayInt.current); }, []);

  const label = progress > 0.02 ? (gesture.kind === 'taps' ? `${tapCount}/${gesture.target}` : `${Math.round(progress*100)}%`) : null;

  return (
    <SlideMount
      photo={photo} blur={gesture.blur} state={photo.stage}
      progress={progress} gestureLabel={label}
      onMouseDown={gesture.kind === 'hold' ? onHoldStart : undefined}
      onMouseUp={gesture.kind === 'hold' ? onHoldEnd : undefined}
      onMouseLeave={gesture.kind === 'hold' ? onHoldEnd : gesture.kind === 'scrub' ? () => { scrubAccum.current = 0; setProgress(0); } : undefined}
      onClick={gesture.kind === 'taps' || gesture.kind === 'click' ? onTap : undefined}
      onMouseMove={gesture.kind === 'scrub' ? onScrubMove : undefined}
    />
  );
}

function scatterPhotos(photos) {
  const order = ['bath','wash','dry','ready'];
  const buckets = order.map(k => photos.filter(p => p.stage === k));
  const out = []; let added = true;
  while (added) { added = false; for (const i of [0,2,1,3]) if (buckets[i].length) { out.push(buckets[i].shift()); added = true; } }
  return out;
}

function Gallery({ photos, onAdvance, onOpen, onBack }) {
  const counts = STATE_ORDER.reduce((acc, k) => { acc[k] = photos.filter(p => p.stage === k).length; return acc; }, {});
  const ordered = useMemo(() => scatterPhotos(photos), [photos]);
  const DARK_BG = '#111111', DARK_TEXT = '#FFF', DARK_MUTED = 'rgba(255,255,255,0.55)', DARK_RULE = 'rgba(255,255,255,0.18)';

  return (
    <div style={{ width: '100%', height: '100%', background: DARK_BG, color: DARK_TEXT, paddingTop: 56, display: 'flex', flexDirection: 'column', position: 'relative', fontFamily: 'var(--sans)' }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.06, pointerEvents: 'none', mixBlendMode: 'overlay', backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")" }}/>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 200, background: 'radial-gradient(ellipse at 50% 0%, rgba(194,74,44,0.10) 0%, transparent 70%)', pointerEvents: 'none' }}/>
      <div style={{ padding: '12px 22px 0', position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', gap: 16 }}>
        <div onClick={onBack} style={{ cursor: 'pointer', padding: '4px 4px 4px 0', font: '500 11px var(--font-serif)', fontStyle: 'italic', color: DARK_MUTED }}>‹ back</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span style={{ font: '500 11px var(--font-serif)', fontStyle: 'italic', color: DARK_MUTED }}>§ iii</span>
          <span style={{ font: '600 12px var(--font-serif)', textTransform: 'uppercase', letterSpacing: '0.12em', whiteSpace: 'nowrap', color: DARK_TEXT }}>darkroom</span>
        </div>
      </div>
      <div style={{ margin: '4px 22px 0', borderBottom: `1px solid ${DARK_RULE}`, position: 'relative', zIndex: 2 }}/>
      <div style={{ padding: '10px 22px 8px', position: 'relative', zIndex: 2, display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 14, rowGap: 6 }}>
        {[
          { k:'bath',  title:'DEVELOP', verb:'Hold to agitate' },
          { k:'wash',  title:'STOP',    verb:'Tap 5× to rinse' },
          { k:'dry',   title:'DRY',     verb:'Scrub in place' },
          { k:'ready', title:'READY',   verb:'Open to share' },
        ].map(({k,title,verb}) => (
          <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 12, height: 12, flexShrink: 0, background: TINT[k], border: `1px solid ${TINT_EDGE[k]}`, borderRadius: 2 }}/>
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1, minWidth: 0 }}>
              <span style={{ font: '600 9.5px var(--font-mono)', letterSpacing: '0.16em', color: DARK_TEXT }}>{title} <span style={{ color: DARK_MUTED, fontWeight: 500 }}>· {counts[k] || 0}</span></span>
              <span style={{ font: '500 9.5px var(--sans) ', color: DARK_MUTED, letterSpacing: '0.02em', marginTop: 1 }}>{verb}</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{ margin: '0 22px', borderBottom: `1px solid ${DARK_RULE}`, position: 'relative', zIndex: 2 }}/>
      <div style={{ flex: 1, overflowY: 'auto', padding: '10px 14px 32px', position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 6, alignItems: 'start', justifyItems: 'stretch' }}>
          {ordered.map(photo => (<DevelopingSlide key={photo.id} photo={photo} onAdvance={onAdvance} onOpen={onOpen}/>))}
        </div>
      </div>

    </div>
  );
}

// ─── 04 PhotoDetail (shake to develop) ───────────────────────────
function PhotoDetail({ photo, onBack, onContinue }) {
  const [revealed, setRevealed] = useState(false);
  const [progress, setProgress] = useState(0);
  const lastX = useRef(null), lastT = useRef(0), lastDir = useRef(0), decay = useRef(null), continueTimer = useRef(null);

  const onMove = (e) => {
    if (revealed) return;
    const t = Date.now();
    if (lastX.current != null) {
      const dx = e.clientX - lastX.current;
      const dt = Math.max(1, t - lastT.current);
      const speed = Math.abs(dx)/dt; const dir = Math.sign(dx);
      if (dir !== 0 && dir !== lastDir.current && speed > 0.4) {
        setProgress(p => { const next = Math.min(1, p + 0.06); if (next >= 1 && !revealed) setTimeout(() => setRevealed(true), 200); return next; });
        lastDir.current = dir;
      }
    }
    lastX.current = e.clientX; lastT.current = t;
    clearInterval(decay.current);
    decay.current = setInterval(() => {
      if (Date.now() - lastT.current > 220) {
        setProgress(p => { const next = Math.max(0, p - 0.015); if (next === 0) clearInterval(decay.current); return next; });
      }
    }, 80);
  };

  useEffect(() => {
    if (revealed) {
      continueTimer.current = setTimeout(() => onContinue && onContinue(), 400);
      return () => { clearTimeout(continueTimer.current); };
    }
  }, [revealed, onContinue]);

  useEffect(() => () => clearInterval(decay.current), []);

  const blurAmount = revealed ? 0 : 12 * (1 - progress * 0.7);
  const veilOpacity = revealed ? 0 : 0.45 * (1 - progress);

  return (
    <div style={{ width: '100%', height: '100%', background: PAPER, color: INK, paddingTop: 56, display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <div style={{ padding: '12px 22px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div onClick={onBack} style={{ cursor: 'pointer', padding: 4, font: '500 11px var(--font-serif)', fontStyle: 'italic', color: INK3 }}>‹ back</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span style={{ font: '500 11px var(--font-serif)', fontStyle: 'italic', color: INK3 }}>§ iv</span>
          <span style={{ font: '600 12px var(--font-serif)', textTransform: 'uppercase', letterSpacing: '0.18em' }}>develop</span>
        </div>
        <div style={{ width: 36 }}/>
      </div>
      <div style={{ margin: '4px 22px 0', borderBottom: `1px solid ${RULE}` }}/>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px 24px 4px', position: 'relative' }}>
        <div onMouseMove={onMove} style={{ position: 'relative', width: 240, cursor: revealed ? 'default' : 'grab', userSelect: 'none' }}>
          <div style={{ width: '100%', aspectRatio: '1/1', background: TINT.ready, borderRadius: 14, boxShadow: `inset 0 0 0 1px ${TINT_EDGE.ready}, inset 0 1px 0 rgba(255,255,255,0.55), inset 0 -1px 0 rgba(0,0,0,0.08), 0 2px 0 rgba(0,0,0,0.18), 0 16px 32px rgba(21,17,14,0.18)`, position: 'relative' }}>
            <div style={{ position: 'absolute', inset: 0, opacity: 0.32, pointerEvents: 'none', mixBlendMode: 'multiply', borderRadius: 14, overflow: 'hidden', backgroundImage: CARDBOARD }}/>
            <div style={{ position: 'absolute', top: 18, left: 18, right: 18, height: '12%', pointerEvents: 'none', zIndex: 3 }}/>
            <div style={{ position: 'absolute', top: '30%', left: '18%', right: '18%', aspectRatio: '3/2', overflow: 'hidden', background: '#0E0B09', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.85), inset 0 2px 4px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.18)' }}>
              <FakePhoto scheme={photo.scheme} blur={blurAmount}/>
              <div style={{ position: 'absolute', inset: 0, background: `rgba(245,238,223,${veilOpacity})`, transition: 'background 80ms linear' }}/>
            </div>
            <div style={{ position: 'absolute', left: 18, bottom: 16, font: '500 9px var(--font-mono)', color: INK, opacity: 0.78, letterSpacing: '0.04em' }}>{photo.annot && photo.annot.date}</div>
            <div style={{ position: 'absolute', right: 18, bottom: 16, font: '500 9px var(--font-mono)', color: INK, opacity: 0.78, letterSpacing: '0.04em' }}>{photo.annot && photo.annot.location}</div>
          </div>
          {!revealed && (
            <div style={{ position: 'absolute', top: '50%', left: '18%', right: '18%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, pointerEvents: 'none', zIndex: 4 }}>
              <div style={{ font: '500 10px var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.24em', color: 'rgba(245,238,223,0.95)', textShadow: '0 1px 2px rgba(0,0,0,0.6)' }}>shake to develop</div>
              <div style={{ width: '70%', height: 3, background: 'rgba(255,255,255,0.18)', borderRadius: 999, overflow: 'hidden' }}>
                <div style={{ width: `${progress*100}%`, height: '100%', background: '#fff', transition: 'width 80ms linear' }}/>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="flex-1" />
    </div>
  );
}

// ─── 04.5 ShareDedicate ──────────────────────────────────────────
function ShareDedicate({ photo, onSent }) {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [dedications, setDedications] = useState({});
  const [activeName, setActiveName] = useState(null);
  const [draft, setDraft] = useState('');
  const [shared, setShared] = useState('');
  const [sending, setSending] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    // Start transition sequence on mount
    const t = setTimeout(() => setIsTransitioning(true), 50);
    return () => clearTimeout(t);
  }, []);

  const FACES = [
    { name: 'mom',    x: '15%', y: '15.5%', w: '17%', h: '25.5%' },
    { name: 'yarden', x: '45%', y: '33.2%', w: '17.5%', h: '26%' },
  ];
  useEffect(() => { if (activeName && inputRef.current) inputRef.current.focus(); }, [activeName]);
  const DARK_BG = '#111', DARK_TEXT = '#FFF', DARK_MUTED = 'rgba(255,255,255,0.55)', DARK_RULE = 'rgba(255,255,255,0.18)';
  const dedicationToShow = (activeName === 'all' ? draft : activeName ? draft : shared || dedications[FACES[0].name] || dedications[FACES[1].name] || '').slice(0, 36);
  const openIndividual = (name) => { setActiveName(name); setDraft(dedications[name] || `for ${name} — `); };
  const openShared = () => { setActiveName('all'); setDraft(shared || ''); };
  const commitDraft = () => { if (activeName === 'all') setShared(draft); else if (activeName) setDedications(d => ({ ...d, [activeName]: draft })); setActiveName(null); setDraft(''); };
  const clearDraft = () => { if (activeName === 'all') setShared(''); else if (activeName) setDedications(d => { const n = {...d}; delete n[activeName]; return n; }); setActiveName(null); setDraft(''); };
  const handleSend = () => {
    if (sending) return;
    setSending(true);
    const finalDed = shared || dedications[FACES[0].name] || dedications[FACES[1].name] || '';
    setTimeout(() => onSent && onSent({ dedication: finalDed, recipients: FACES.map(f => f.name) }), 1100);
  };

  return (
    <div 
      className="w-full h-full pt-14 flex flex-col relative font-[var(--sans)] overflow-hidden transition-colors duration-[700ms] ease-in-out"
      style={{ background: isTransitioning ? DARK_BG : PAPER, color: isTransitioning ? DARK_TEXT : INK }}
    >
      <div className={`absolute inset-0 opacity-0.06 pointer-events-none mix-blend-overlay transition-opacity duration-700 ${isTransitioning ? 'opacity-100' : 'opacity-0'}`} style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")" }}/>
      <div className={`absolute top-0 left-0 right-0 h-[200px] pointer-events-none transition-opacity duration-700 ${isTransitioning ? 'opacity-100' : 'opacity-0'}`} style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(194,74,44,0.10) 0%, transparent 70%)' }}/>
      
      <div className={`transition-all duration-[700ms] ease-in-out ${isTransitioning ? 'opacity-100' : 'opacity-0 translate-y-[-20px]'}`}>
        <div style={{ padding: '12px 22px 0', position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ width: 36 }}/>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span style={{ font: '500 11px var(--font-serif)', fontStyle: 'italic', color: isTransitioning ? DARK_MUTED : INK3 }}>§ iv·5</span>
            <span style={{ font: '600 12px var(--font-serif)', textTransform: 'uppercase', letterSpacing: '0.18em' }}>share &amp; dedicate</span>
          </div>
          <div style={{ width: 36 }}/>
        </div>
        <div style={{ margin: '4px 22px 0', borderBottom: `1px solid ${isTransitioning ? DARK_RULE : RULE}`, position: 'relative', zIndex: 2 }}/>
      </div>

      <div className="flexShrink-0 flex items-center justify-center w-full px-8 relative z-2 transition-all duration-[700ms] ease-in-out" style={{ paddingTop: isTransitioning ? '10px' : '40px' }}>
        <div 
          className="relative transition-all duration-[700ms] ease-in-out shadow-2xl" 
          style={{ width: isTransitioning ? '260px' : '240px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', aspectRatio: '1/1', background: TINT.ready, borderRadius: 14, boxShadow: `inset 0 0 0 1px ${TINT_EDGE.ready}, inset 0 1px 0 rgba(255,255,255,0.55), inset 0 -1px 0 rgba(0,0,0,0.08), 0 2px 0 rgba(0,0,0,0.18)`, position: 'relative' }}>
            <div style={{ position: 'absolute', inset: 0, opacity: 0.32, pointerEvents: 'none', mixBlendMode: 'multiply', borderRadius: 14, overflow: 'hidden', backgroundImage: CARDBOARD }}/>
            <div style={{ position: 'absolute', top: 16, left: 22, right: 22, height: '13%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-marker)', fontSize: 18, lineHeight: 1, color: PENCIL, textAlign: 'center', pointerEvents: 'none', zIndex: 3, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
              <span className={`transition-opacity duration-700 delay-300 ${isTransitioning ? 'opacity-100' : 'opacity-0'}`} style={{ maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', display: 'inline-block', whiteSpace: 'nowrap' }}>
                {dedicationToShow}
                {activeName && (<span style={{ display: 'inline-block', width: 2, height: 14, background: PENCIL, marginLeft: 2, verticalAlign: 'middle', animation: 'dots 1.0s infinite' }}/>)}
              </span>
            </div>
            <div style={{ width: '76%', aspectRatio: '3/2', overflow: 'hidden', background: '#0E0B09', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.85), inset 0 2px 4px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.18)', position: 'relative', zIndex: 2 }}>
              <img src="/assets/pic-finale.jpg" alt="Final" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              {FACES.map((f, i) => (
                <div key={f.name} className={`absolute transition-opacity duration-[700ms] delay-[400ms] ${isTransitioning ? 'opacity-100' : 'opacity-0'}`} style={{ top: f.y, left: f.x, width: f.w, height: f.h, border: '1px solid rgba(255,255,255,0.9)' }}>
                  <button onClick={() => openIndividual(f.name)} style={{ position: 'absolute', top: -1, left: -1, transform: 'translateY(-100%)', font: '600 9px var(--font-mono)', color: 'black', background: '#fff', border: '1px solid #fff', padding: '2px 6px', cursor: 'pointer', letterSpacing: '0.04em', transition: 'background 160ms var(--ease-soft)' }}
                    onMouseEnter={e => e.currentTarget.style.background = '#F5EEDF'}
                    onMouseLeave={e => e.currentTarget.style.background = '#fff'}>
                    @{f.name}{dedications[f.name] ? ' ✓' : ''}
                  </button>
                </div>
              ))}
            </div>
            <div className={`transition-opacity duration-700 delay-300 ${isTransitioning ? 'opacity-78' : 'opacity-0'}`} style={{ position: 'absolute', left: 18, bottom: 16, font: '500 9px var(--font-mono)', color: 'black', letterSpacing: '0.04em' }}>1.21.26</div>
            <div className={`transition-opacity duration-700 delay-300 ${isTransitioning ? 'opacity-78' : 'opacity-0'}`} style={{ position: 'absolute', right: 18, bottom: 16, font: '500 9px var(--font-mono)', color: 'black', letterSpacing: '0.04em' }}>Eilat</div>
          </div>
        </div>
      </div>
      
      <div className={`flex-1 min-h-0 overflow-y-auto pb-11 pt-[10px] relative z-2 flex flex-col gap-[10px] transition-all duration-[700ms] delay-[300ms] px-[22px] ${isTransitioning ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'}`}>
        {!activeName && !sending && (
          <>
            <div style={{ font: '600 10px var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.24em', color: DARK_MUTED }}>{FACES.length} faces found · tap a tag to dedicate</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {FACES.map(f => (
                <div key={f.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: `1px solid ${DARK_RULE}` }}>
                  <span style={{ font: '500 13px var(--font-mono)', color: DARK_TEXT, letterSpacing: '0.04em' }}>@{f.name}{dedications[f.name] ? ' · dedicated' : ''}</span>
                  <button onClick={() => openIndividual(f.name)} style={{ background: 'transparent', color: DARK_MUTED, border: 0, cursor: 'pointer', font: '500 10px var(--font-mono)', letterSpacing: '0.18em', textTransform: 'uppercase', padding: 4 }}>{dedications[f.name] ? 'edit ›' : 'dedicate ›'}</button>
                </div>
              ))}
            </div>
            <button onClick={openShared} style={{ marginTop: 6, padding: '12px 14px', background: 'transparent', color: DARK_TEXT, border: `1px dashed rgba(255,255,255,0.45)`, borderRadius: 2, cursor: 'pointer', font: '600 11px var(--font-mono)', letterSpacing: '0.16em', textTransform: 'uppercase', textAlign: 'left', position: 'relative' }}>
              {shared ? (<>
                <span style={{ display: 'block', fontFamily: 'var(--font-marker)', fontSize: 18, letterSpacing: '0.02em', textTransform: 'none', color: '#fff' }}>{shared}</span>
                <span style={{ display: 'block', font: '500 9px var(--font-mono)', color: DARK_MUTED, marginTop: 4, letterSpacing: '0.18em' }}>shared with all · tap to edit</span>
              </>) : (<span>+ add shared dedication to all</span>)}
            </button>
            <button onClick={handleSend} style={{ marginTop: 4, padding: '12px 14px', background: '#fff', color: INK, border: '1px solid #fff', borderRadius: 2, cursor: 'pointer', font: '600 11px var(--font-mono)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>send</button>
          </>
        )}
        {activeName && !sending && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ font: '600 10px var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.24em', color: DARK_MUTED }}>{activeName === 'all' ? 'shared dedication · to all' : `write on the mount · @${activeName}`}</div>
            <input ref={inputRef} value={draft}
              onChange={e => setDraft(e.target.value.slice(0, 36))}
              onKeyDown={e => e.key === 'Enter' && commitDraft()}
              placeholder={activeName === 'all' ? 'one note for everyone…' : `for ${activeName} …`}
              style={{ width: '100%', boxSizing: 'border-box', background: 'transparent', border: 0, outline: 0, borderBottom: '1px solid rgba(255,255,255,0.6)', padding: '6px 0', fontFamily: 'var(--font-marker)', fontSize: 22, color: '#fff' }}/>
            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              <button onClick={clearDraft} style={{ flex: 1, padding: '10px 14px', background: 'transparent', color: DARK_TEXT, border: '1px solid rgba(255,255,255,0.35)', borderRadius: 2, cursor: 'pointer', font: '600 11px var(--font-mono)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>clear</button>
              <button onClick={commitDraft} style={{ flex: 1, padding: '10px 14px', background: '#fff', color: INK, border: '1px solid #fff', borderRadius: 2, cursor: 'pointer', font: '600 11px var(--font-mono)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>done</button>
            </div>
            <div style={{ font: '400 10px var(--font-serif)', fontStyle: 'italic', color: DARK_MUTED }}>{36 - draft.length} characters left · fits the paper margin</div>
          </div>
        )}
        {sending && (
          <div style={{ padding: '24px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div style={{ font: '600 10px var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.3em', color: '#fff' }}>sending<span style={{ animation: 'dots 1.4s infinite' }}>…</span></div>
            <div style={{ width: 140, height: 2, background: 'rgba(255,255,255,0.18)', borderRadius: 999, overflow: 'hidden', marginTop: 4 }}>
              <div style={{ width: '100%', height: '100%', background: '#fff', transform: 'translateX(-100%)', animation: 'sendBar 1100ms var(--ease-soft) forwards' }}/>
            </div>
            <div style={{ font: '400 11px var(--font-serif)', fontStyle: 'italic', color: DARK_MUTED, marginTop: 4 }}>delivering print to recipients</div>
          </div>
        )}
      </div>

    </div>
  );
}

// ─── 04.7 SharedGallery ──────────────────────────────────────────
function SharedMount({ item }) {
  return (
    <div style={{ width: '100%', aspectRatio: '1/1', background: TINT.ready, borderRadius: 11, boxShadow: `inset 0 0 0 1px ${TINT_EDGE.ready}, inset 0 1px 0 rgba(255,255,255,0.45), inset 0 -1px 0 rgba(0,0,0,0.10), 0 1px 0 rgba(0,0,0,0.20), 0 4px 10px rgba(21,17,14,0.16)`, position: 'relative', animation: item.fresh ? 'fadeIn 500ms var(--ease-soft) both' : undefined }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.32, pointerEvents: 'none', mixBlendMode: 'multiply', borderRadius: 11, overflow: 'hidden', backgroundImage: CARDBOARD }}/>
      {item.dedication && (
        <div style={{ position: 'absolute', top: '6%', left: '8%', right: '8%', height: '14%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-marker)', fontSize: 10, lineHeight: 1, color: PENCIL, textAlign: 'center', pointerEvents: 'none', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
          <span style={{ maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', display: 'inline-block' }}>{item.dedication}</span>
        </div>
      )}
      <div style={{ position: 'absolute', top: '30%', left: '18%', right: '18%', aspectRatio: '3/2', overflow: 'hidden', background: '#0E0B09', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.85), inset 0 2px 4px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.18)' }}>
        <img src={item.imgUrl} alt="memory" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: '9%', textAlign: 'center', font: '500 6.2px var(--font-mono)', color: INK, letterSpacing: '0.04em', opacity: 0.78, whiteSpace: 'nowrap' }}>{item.date}</div>
    </div>
  );
}

function SharedGallery({ justSent, onBack }) {
  const FRIENDS = ['yarden','mom'];
  const SAMPLE_DEDS = ['happy birthday mom','rooftop, late june','for yarden — see you soon','first roll · 2026','we made it', 'one more for the wall'];
  const items = useMemo(() => {
    const images = [pic1, pic2, pic3, pic4, pic5, pic6];
    return images.map((img, i) => ({
      id: `s-${i+1}`,
      imgUrl: img,
      dedication: SAMPLE_DEDS[i] || '',
      date: `${1+(i%12)}.${1+((i*5)%28)}.26`
    }));
  }, []);
  const Avatar = ({ ch, bg }) => (
    <div style={{ width: 36, height: 36, borderRadius: '50%', background: bg, border: '2px solid #EBE1D1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-marker)', fontSize: 18, color: '#fff', boxShadow: '0 2px 6px rgba(21,17,14,0.18)' }}>{ch}</div>
  );
  return (
    <div style={{ width: '100%', height: '100%', background: '#EBE1D1', color: INK, paddingTop: 56, display: 'flex', flexDirection: 'column', position: 'relative', fontFamily: 'var(--sans)' }}>
      <div style={{ padding: '14px 22px 0', display: 'flex', alignItems: 'center', gap: 16 }}>
        <div onClick={onBack} style={{ cursor: 'pointer', padding: 4, font: '500 11px var(--font-serif)', fontStyle: 'italic', color: INK3 }}>‹ back</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span style={{ font: '500 11px var(--font-serif)', fontStyle: 'italic', color: INK3 }}>§ iv·7</span>
          <span style={{ font: '600 12px var(--font-serif)', textTransform: 'uppercase', letterSpacing: '0.18em', color: INK }}>shared</span>
        </div>
      </div>
      <div style={{ margin: '4px 22px 0', borderBottom: `1px solid ${RULE}` }}/>
      <div style={{ padding: '14px 22px 6px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', marginLeft: -8 }}>
          <Avatar ch="n" bg="#2A241D"/>
          <div style={{ marginLeft: -10 }}><Avatar ch="y" bg="#9A7A72"/></div>
          <div style={{ marginLeft: -10 }}><Avatar ch="m" bg="#587A77"/></div>
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: 1, color: INK, letterSpacing: '-0.01em', marginTop: 2 }}>shared memories</div>
        <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 12, color: INK3 }}>with {FRIENDS.join(' & ')} · {items.length} prints</div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 14px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 6, alignItems: 'start', justifyItems: 'stretch' }}>
          {items.map(item => (<SharedMount key={item.id} item={item}/>))}
        </div>
      </div>

    </div>
  );
}

// ─── 05 Profile ──────────────────────────────────────────────────
function Profile({ onBack }) {
  return (
    <div style={{ width: '100%', height: '100%', background: '#EBE1D1', color: INK, paddingTop: 56, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', overflow: 'hidden', fontFamily: 'var(--sans)' }}>
      <div style={{ width: '100%', padding: '12px 22px 0', display: 'flex', alignItems: 'baseline', gap: 6 }}>
        <span style={{ font: '500 11px var(--font-serif)', fontStyle: 'italic', color: INK3 }}>§ v</span>
        <span style={{ font: '600 12px var(--font-serif)', textTransform: 'uppercase', letterSpacing: '0.18em', color: INK }}>profile</span>
      </div>
      <div style={{ margin: '4px 22px 0', borderBottom: `1px solid ${RULE}`, width: 'calc(100% - 44px)' }}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18, padding: '0 32px', width: '100%' }}>
        <div style={{ width: 96, height: 96, borderRadius: '50%', border: `1.5px solid ${INK}`, background: PAPER2, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-marker)', fontSize: 48, color: INK, boxShadow: '0 6px 14px rgba(21,17,14,0.10)' }}>n</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 42, lineHeight: 1, color: INK, letterSpacing: '-0.02em' }}>noam</div>
        <div style={{ fontFamily: 'var(--font-hand)', fontSize: 18, color: INK2, textAlign: 'center', marginTop: -8 }}>out of photos for today</div>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: 48, marginTop: 6, width: '100%' }}>
          {[{ label:'today', value:'6/6' },{ label:'shared', value:'5' }].map(({label,value}) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ font: '500 22px var(--font-serif)', color: INK, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{value}</div>
              <div style={{ font: '600 9px var(--sans) ', textTransform: 'uppercase', letterSpacing: '0.22em', color: INK3, marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>
        
        <div className="flex flex-col items-center mt-12 gap-4">
          <button 
            className="bg-transparent text-[#15110E] border border-[#262220] rounded-[2px] px-5 py-[11px] font-semibold text-[13px] tracking-[0.16em] uppercase cursor-pointer hover:bg-[#F5EEDF] transition-colors"
            style={{ fontFamily: 'var(--sans)' }}
          >
            go to your shared galleries
          </button>
          <Pill kind="secondary" size="sm" onClick={onBack}>back</Pill>
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: 18, right: 22, font: '500 9px var(--font-serif)', color: INK3, letterSpacing: '0.06em' }}>—  5  —</div>
    </div>
  );
}

// ─── Crash boundary ──────────────────────────────────────────────
class CrashBoundary extends React.Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(err) { return { err }; }
  componentDidCatch(err, info) { this.setState({ err, info }); console.error('[CrashBoundary]', err, info); }
  render() {
    if (!this.state.err) return this.props.children;
    const err = this.state.err;
    return (
      <div style={{ width: 390, minHeight: 800, background: '#150A0A', color: '#FFD2C9', padding: 24, fontFamily: 'JetBrains Mono, monospace', fontSize: 11, lineHeight: 1.5, overflow: 'auto', boxSizing: 'border-box', border: '2px solid #C0322A', borderRadius: 48 }}>
        <div style={{ color: '#FF6B5A', fontWeight: 700, marginBottom: 8, letterSpacing: '0.2em', textTransform: 'uppercase' }}>react crash</div>
        <div style={{ color: '#FFF', marginBottom: 12, fontSize: 13 }}>{err.message || String(err)}</div>
        <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', color: 'rgba(255,210,201,0.7)', fontSize: 10 }}>{err.stack || ''}</pre>
      </div>
    );
  }
}

// ─── Root: nav + screen routing ──────────────────────────────────
const SCREENS = [
  { id: 'splash',  label: '01 splash' },
  { id: 'camera',  label: '02 camera' },
  { id: 'gallery', label: '03 darkroom' },
  { id: 'photo',   label: '04 develop' },
  { id: 'share',   label: '04·5 share' },
  { id: 'shared',  label: '04·7 shared' },
  { id: 'out',     label: '05 profile' },
];

function Root() {
  const [screen, setScreen] = useState('splash');
  const [quota, setQuota] = useState(6);
  const [photos, setPhotos] = useState(seedPhotos);
  const [openId, setOpenId] = useState(null);
  const [justSent, setJustSent] = useState(null);

  useEffect(() => {
    const h = e => { if (e.key === 'Escape') { setScreen('splash'); setQuota(6); setPhotos(seedPhotos()); setOpenId(null); setJustSent(null); } };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  useEffect(() => {
    const nav = document.getElementById('nav');
    if (!nav) return;
    nav.innerHTML = '';
    SCREENS.forEach(s => {
      const b = document.createElement('button');
      b.textContent = s.label;
      if (s.id === screen) b.classList.add('active');
      b.onclick = () => setScreen(s.id);
      nav.appendChild(b);
    });
  }, [screen]);

  const advance = (id) => setPhotos(ps => ps.map(p => {
    if (p.id !== id) return p;
    const i = STATE_ORDER.indexOf(p.stage);
    return { ...p, stage: STATE_ORDER[Math.min(i+1, 3)] };
  }));
  const reveal = (id) => {
    setPhotos(ps => ps.map(p => p.id === id ? { ...p, revealed: true } : p));
    setOpenId(id); setScreen('photo');
  };
  const shoot = () => {
    if (quota <= 0) { setScreen('out'); return; }
    setPhotos(ps => {
      const idx = ps.length + 1;
      return [...ps, { id: Date.now(), stage: 'bath', revealed: false, scheme: ['a','b','c','d','e'][Math.floor(Math.random()*5)], caption: `shot ${idx}`, annot: annotateNew(idx, `shot ${idx}`) }];
    });
    setQuota(q => { const next = q - 1; if (next === 0) setTimeout(() => setScreen('out'), 600); return next; });
  };

  let body = null;
  if (screen === 'splash')  body = <Splash onDone={() => setScreen('camera')}/>;
  if (screen === 'camera')  body = <Camera onShoot={shoot} onGallery={() => setScreen('gallery')} quotaLeft={quota}/>;
  if (screen === 'gallery') body = <Gallery photos={photos} onAdvance={advance} onOpen={id => reveal(id)} onBack={() => setScreen('camera')}/>;
  if (screen === 'photo') {
    const photo = photos.find(p => p.id === openId) || photos.find(p => p.revealed) || photos[0];
    body = <PhotoDetail photo={photo} onBack={() => setScreen('gallery')} onContinue={() => setScreen('share')}/>;
  }
  if (screen === 'share') {
    const photo = photos.find(p => p.id === openId) || photos.find(p => p.revealed) || photos[0];
    body = <ShareDedicate photo={photo} onSent={(payload) => { setJustSent({ ...photo, dedication: payload && payload.dedication }); setScreen('shared'); }}/>;
  }
  if (screen === 'shared') body = <SharedGallery justSent={justSent} onBack={() => setScreen('out')}/>;
  if (screen === 'out')    body = <Profile onBack={() => { setQuota(6); setPhotos(seedPhotos()); setScreen('gallery'); }}/>;

  return <IOSDevice dark={false}>{body}</IOSDevice>;
}

export default function App() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#f4f3ec] p-4">
      <div className="w-full max-w-md">
        <CrashBoundary><Root/></CrashBoundary>
      </div>
    </div>
  );
}
