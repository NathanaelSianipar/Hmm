import type { CSSProperties, RefObject } from "react";

export type Mood = "idle" | "smile" | "wave" | "jump" | "lift";

// Tokoh kecil di kotak Connect With Me. Posisi pupil dan kepala dikendalikan lewat CSS variable
// --lx / --ly (-1 sampai 1) yang diatur dari Contact.tsx, jadi tidak perlu render ulang saat kursor bergerak.
const CSS = `
.ch{overflow:visible;--lx:0;--ly:0}
.ch-head{transform-origin:60px 92px;transform:translate(calc(var(--lx)*3px),calc(var(--ly)*2px)) rotate(calc(var(--lx)*6deg));transition:transform .12s ease-out}
.ch-pupil{transform:translate(calc(var(--lx)*2.8px),calc(var(--ly)*2.4px));transition:transform .08s ease-out}
.ch-eyes{transform-origin:60px 62px;animation:ch-blink 5s infinite}
.ch-smile .ch-eyes{transform:scaleY(.8);animation:none}
.ch-armL{transform-origin:37px 101px;transition:transform .25s ease}
.ch-armR{transform-origin:83px 101px;transition:transform .25s ease}
.ch-legL{transform-origin:50px 134px}
.ch-legR{transform-origin:70px 134px}
.ch-idle .ch-body,.ch-smile .ch-body{animation:ch-bob 3.2s ease-in-out infinite}
.ch-wave .ch-armR{animation:ch-wave .7s ease-in-out infinite;transform:rotate(-150deg)}
.ch-wave .ch-body{animation:ch-bob 3.2s ease-in-out infinite}
.ch-jump .ch-body{animation:ch-jump .62s ease-in-out infinite}
.ch-jump .ch-shadow{animation:ch-shadow .62s ease-in-out infinite;transform-origin:60px 162px}
.ch-jump .ch-armL{transform:rotate(155deg)}
.ch-jump .ch-armR{transform:rotate(-155deg)}
.ch-lift .ch-armL{animation:ch-flailL .4s ease-in-out infinite}
.ch-lift .ch-armR{animation:ch-flailR .4s ease-in-out infinite}
.ch-lift .ch-legL{animation:ch-kick .36s ease-in-out infinite}
.ch-lift .ch-legR{animation:ch-kick .36s ease-in-out infinite reverse}
@keyframes ch-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.5px)}}
@keyframes ch-blink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.08)}}
@keyframes ch-wave{0%,100%{transform:rotate(-132deg)}50%{transform:rotate(-168deg)}}
@keyframes ch-jump{0%,100%{transform:translateY(0) scale(1.04,.96)}12%{transform:translateY(0) scale(1,1)}50%{transform:translateY(-36px) scale(.97,1.03)}88%{transform:translateY(0) scale(1,1)}}
@keyframes ch-shadow{0%,100%{transform:scale(1)}50%{transform:scale(.7)}}
@keyframes ch-kick{0%,100%{transform:rotate(-18deg)}50%{transform:rotate(18deg)}}
@keyframes ch-flailL{0%,100%{transform:rotate(55deg)}50%{transform:rotate(95deg)}}
@keyframes ch-flailR{0%,100%{transform:rotate(-95deg)}50%{transform:rotate(-55deg)}}
@media (prefers-reduced-motion:reduce){.ch *{animation:none!important;transition:none!important}}
`;

const SKIN = "#f6cfa8";
const HAIR = "#2a2f4a";

export default function Buddy({ mood, rootRef }: { mood: Mood; rootRef?: RefObject<SVGSVGElement | null> }) {
  const happyEyes = mood === "jump";
  const bigSmile = mood === "smile" || mood === "wave" || mood === "jump";
  return (
    <svg ref={rootRef} viewBox="0 0 120 170" width="104" height="148" className={`ch ch-${mood}`} style={{ "--lx": 0, "--ly": 0 } as CSSProperties} aria-hidden focusable="false">
      <style>{CSS}</style>
      <circle cx="60" cy="96" r="58" className="fill-accent" opacity=".1" />
      <ellipse className="ch-shadow" cx="60" cy="162" rx="26" ry="5" fill="#000" opacity=".16" />

      <g className="ch-body">
        {/* kaki */}
        <g className="ch-legL">
          <rect x="44" y="134" width="12" height="20" rx="5" fill="#334155" />
          <ellipse cx="49" cy="157" rx="11" ry="5.5" fill="#fff" stroke="#94a3b8" strokeWidth="1.5" />
        </g>
        <g className="ch-legR">
          <rect x="64" y="134" width="12" height="20" rx="5" fill="#334155" />
          <ellipse cx="71" cy="157" rx="11" ry="5.5" fill="#fff" stroke="#94a3b8" strokeWidth="1.5" />
        </g>

        {/* leher + hoodie */}
        <rect x="54" y="84" width="12" height="12" rx="4" fill={SKIN} />
        <rect x="33" y="92" width="54" height="46" rx="17" className="fill-accent" />
        <rect x="33" y="130" width="54" height="8" rx="4" fill="#000" opacity=".12" />
        <ellipse cx="60" cy="93" rx="17" ry="7" fill="#000" opacity=".2" />
        <rect x="45" y="117" width="30" height="14" rx="6" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="1.5" />
        <g stroke="#fff" strokeWidth="2" strokeLinecap="round">
          <line x1="54" y1="99" x2="54" y2="111" />
          <line x1="66" y1="99" x2="66" y2="111" />
        </g>

        {/* lengan */}
        <g className="ch-armL">
          <rect x="29" y="97" width="13" height="30" rx="6.5" className="fill-accent" stroke="#000" strokeOpacity=".12" />
          <circle cx="35.5" cy="130" r="6" fill={SKIN} />
        </g>
        <g className="ch-armR">
          <rect x="78" y="97" width="13" height="30" rx="6.5" className="fill-accent" stroke="#000" strokeOpacity=".12" />
          <circle cx="84.5" cy="130" r="6" fill={SKIN} />
        </g>

        {/* kepala */}
        <g className="ch-head">
          <circle cx="31" cy="64" r="6" fill={SKIN} />
          <circle cx="89" cy="64" r="6" fill={SKIN} />
          <ellipse cx="60" cy="62" rx="29" ry="28" fill={SKIN} />
          <path d="M31 60 C28 36 42 24 60 24 C80 24 92 38 89 60 C86 48 78 42 68 41 C62 46 50 46 44 41 C36 44 32 50 31 60 Z" fill={HAIR} />
          <path d="M50 29 C52 15 68 12 77 22 C69 20 63 24 61 31 Z" fill={HAIR} />
          <path d="M40 34 C46 28 54 27 58 28" fill="none" stroke="#5b6390" strokeWidth="2" strokeLinecap="round" opacity=".8" />

          {/* headphone */}
          <path d="M28 64 C25 17 95 17 92 64" fill="none" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
          <rect x="21" y="56" width="11" height="21" rx="5.5" fill="#334155" />
          <rect x="23.5" y="60" width="6" height="13" rx="3" className="fill-accent" />
          <rect x="88" y="56" width="11" height="21" rx="5.5" fill="#334155" />
          <rect x="90.5" y="60" width="6" height="13" rx="3" className="fill-accent" />

          {/* alis */}
          <g fill="none" stroke={HAIR} strokeWidth="2.6" strokeLinecap="round" style={bigSmile ? { transform: "translateY(-2px)" } : undefined}>
            <path d="M42 51 Q49 48 56 51" />
            <path d="M64 51 Q71 48 78 51" />
          </g>

          {/* mata */}
          {happyEyes ? (
            <g fill="none" stroke="#1e293b" strokeWidth="3" strokeLinecap="round">
              <path d="M42 64 Q49 55 56 64" />
              <path d="M64 64 Q71 55 78 64" />
            </g>
          ) : (
            <g className="ch-eyes">
              <ellipse cx="49" cy="62" rx="7.5" ry="8.5" fill="#fff" />
              <ellipse cx="71" cy="62" rx="7.5" ry="8.5" fill="#fff" />
              <g className="ch-pupil">
                <circle cx="49" cy="63" r="4.2" fill="#1e293b" />
                <circle cx="71" cy="63" r="4.2" fill="#1e293b" />
                <circle cx="50.4" cy="61.4" r="1.4" fill="#fff" />
                <circle cx="72.4" cy="61.4" r="1.4" fill="#fff" />
              </g>
            </g>
          )}

          {bigSmile && (
            <g fill="#fb7185" opacity=".45">
              <circle cx="41" cy="73" r="4.2" />
              <circle cx="79" cy="73" r="4.2" />
            </g>
          )}

          {/* mulut */}
          {mood === "lift" ? (
            <ellipse cx="60" cy="78" rx="4" ry="5" fill="#7f1d1d" />
          ) : bigSmile ? (
            <g>
              <path d="M49 71 Q60 74 71 71 Q69 87 60 87 Q51 87 49 71 Z" fill="#7f1d1d" />
              <path d="M51 72 Q60 75 69 72 L68.4 76.5 Q60 78.5 51.6 76.5 Z" fill="#fff" />
              <ellipse cx="60" cy="83.5" rx="5" ry="2.6" fill="#f87171" />
            </g>
          ) : (
            <path d="M52 75 Q62 80 69 72" fill="none" stroke="#7c2d12" strokeWidth="2.6" strokeLinecap="round" />
          )}
        </g>
      </g>
    </svg>
  );
}