import type { CSSProperties, RefObject } from "react";

export type Mood = "idle" | "smile" | "wave" | "jump" | "lift" | "daze" | "sit" | "sleepy" | "sleep" | "wake" | "walk" | "look" | "dance" | "stretch" | "vibe" | "sad" | "dream" | "nightmare";

// Tokoh kecil di kotak Connect With Me. Posisi pupil dan kepala dikendalikan lewat CSS variable
// --lx / --ly (-1 sampai 1) yang diatur dari Contact.tsx, jadi tidak perlu render ulang saat kursor bergerak.
const CSS = `
.ch{overflow:visible;--lx:0;--ly:0}
.ch-head{transform-origin:60px 92px;transform:translate(calc(var(--lx)*3px),calc(var(--ly)*2px)) rotate(calc(var(--lx)*6deg));transition:transform .12s ease-out}
.ch-nod{transform-origin:60px 92px;transition:transform .6s cubic-bezier(.34,1.3,.5,1)}
.ch-body{transform-origin:60px 160px;transition:transform .55s cubic-bezier(.34,1.35,.5,1)}
.ch-legL,.ch-legR{transition:transform .5s cubic-bezier(.34,1.3,.5,1)}
.ch-pupil{transform:translate(calc(var(--lx)*2.8px),calc(var(--ly)*2.4px));transition:transform .08s ease-out}
.ch-eyes{transform-origin:60px 62px;animation:ch-blink 5s infinite}
.ch-smile .ch-eyes{transform:scaleY(.8);animation:none}
.ch-armL{transform-origin:37px 101px;transition:transform .25s ease}
.ch-armR{transform-origin:83px 101px;transition:transform .25s ease}
.ch-legL{transform-origin:50px 134px}
.ch-legR{transform-origin:70px 134px}
.ch-lid{transform-origin:60px 50px}
.ch-yawn{transform-origin:60px 74px}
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
.ch-daze .ch-body{animation:ch-bob 3.2s ease-in-out infinite}
.ch-daze .ch-nod{transform:rotate(-8deg)}
.ch-daze .ch-pupil{animation:ch-wander 4.2s ease-in-out infinite}
.ch-daze .ch-q{animation:ch-q 2.6s ease-out infinite}
.ch-sit .ch-body,.ch-sleepy .ch-body,.ch-sleep .ch-body,.ch-dream .ch-body,.ch-nightmare .ch-body{transform:translateY(14px)}
.ch-sit .ch-legL,.ch-sleepy .ch-legL,.ch-sleep .ch-legL,.ch-dream .ch-legL,.ch-nightmare .ch-legL{transform:scaleY(.45) rotate(10deg)}
.ch-sit .ch-legR,.ch-sleepy .ch-legR,.ch-sleep .ch-legR,.ch-dream .ch-legR,.ch-nightmare .ch-legR{transform:scaleY(.45) rotate(-10deg)}
.ch-sit .ch-armL,.ch-sleepy .ch-armL,.ch-sleep .ch-armL,.ch-dream .ch-armL,.ch-nightmare .ch-armL{transform:rotate(14deg)}
.ch-sit .ch-armR,.ch-sleepy .ch-armR,.ch-sleep .ch-armR,.ch-dream .ch-armR,.ch-nightmare .ch-armR{transform:rotate(-14deg)}
.ch-sit .ch-eyes{animation:ch-blink 5s infinite}
.ch-sleepy .ch-nod{animation:ch-nod 3s ease-in-out infinite}
.ch-sleepy .ch-lid{animation:ch-lid 3.6s ease-in-out infinite}
.ch-sleepy .ch-yawn{animation:ch-yawn 5s ease-in-out infinite}
.ch-sleep .ch-nod{transform:rotate(11deg)}
.ch-sleep .ch-body{animation:ch-breathe 3.6s ease-in-out infinite}
.ch-sleep .ch-snore{animation:ch-snore 3.6s ease-in-out infinite}
.ch-sleep .ch-z{animation:ch-z 3.3s ease-out infinite}
.ch-sleep .ch-z2{animation-delay:1.1s}
.ch-sleep .ch-z3{animation-delay:2.2s}
.ch-wake .ch-body{animation:ch-hop .5s ease-out 1}
.ch-wake .ch-eyes{transform:scale(1.1);animation:none}
.ch-wake .ch-armL{transform:rotate(28deg)}
.ch-wake .ch-armR{transform:rotate(-28deg)}
.ch-wake .ch-pop{animation:ch-pop .5s cubic-bezier(.3,1.6,.5,1) 1}
.ch-z,.ch-q{opacity:0}
@keyframes ch-wander{0%,100%{transform:translate(-3px,-3px)}30%{transform:translate(3px,-3.5px)}60%{transform:translate(2px,2px)}80%{transform:translate(-3px,1px)}}
@keyframes ch-q{0%{opacity:0;transform:translate(0,6px) scale(.6) rotate(-10deg)}25%{opacity:1}100%{opacity:0;transform:translate(4px,-12px) scale(1.1) rotate(12deg)}}
@keyframes ch-nod{0%,100%{transform:rotate(0)}40%{transform:rotate(13deg)}55%{transform:rotate(2deg)}80%{transform:rotate(11deg)}}
@keyframes ch-lid{0%,100%{transform:scaleY(.5)}55%{transform:scaleY(.88)}66%{transform:scaleY(.42)}85%{transform:scaleY(.8)}}
@keyframes ch-yawn{0%,55%,100%{transform:scale(.9,.3)}68%,82%{transform:scale(1.15,1.2)}}
@keyframes ch-breathe{0%,100%{transform:translateY(14px) scale(1)}50%{transform:translateY(14px) scale(1.028,1.03)}}
@keyframes ch-snore{0%{transform:scale(.1);opacity:.9}70%{transform:scale(1);opacity:.9}78%{transform:scale(1.25);opacity:.3}100%{transform:scale(1.3);opacity:0}}
@keyframes ch-z{0%{opacity:0;transform:translate(0,8px) scale(.6)}20%{opacity:1}100%{opacity:0;transform:translate(10px,-22px) scale(1.15)}}
@keyframes ch-hop{0%{transform:translateY(0)}35%{transform:translateY(-18px)}100%{transform:translateY(0)}}
@keyframes ch-pop{0%{transform:scale(0)}100%{transform:scale(1)}}
/* mimpi indah: tidur nyenyak */
.ch-dream .ch-body{animation:ch-breathe2 4.6s ease-in-out infinite}
.ch-dream .ch-nod{transform:rotate(9deg)}
.ch-dream .ch-cloud{animation:ch-cloud 3.6s ease-in-out infinite}
.ch-dream .ch-z{animation:ch-zl 4s ease-out infinite}
.ch-dream .ch-z2{animation-delay:1.3s}
.ch-dream .ch-z3{animation-delay:2.6s}
/* mimpi buruk: gemetar dan gelisah */
.ch-nightmare .ch-body{animation:ch-shiver .12s linear infinite}
.ch-nightmare .ch-nod{animation:ch-toss .55s ease-in-out infinite}
.ch-nightmare .ch-cloud{animation:ch-shake .22s linear infinite}
.ch-nightmare .ch-sweat,.ch-wake .ch-sweat{animation:ch-tear 1s ease-in infinite}
.ch-ic{opacity:0}
.ch-dream .ch-ic,.ch-nightmare .ch-ic{animation:ch-ic 6s ease-in-out infinite}
@keyframes ch-breathe2{0%,100%{transform:translateY(14px) scale(1)}50%{transform:translateY(14px) scale(1.04,1.045)}}
@keyframes ch-shiver{0%,100%{transform:translate(-1.4px,14px)}50%{transform:translate(1.4px,14px)}}
@keyframes ch-toss{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(16deg)}}
@keyframes ch-cloud{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.5px)}}
@keyframes ch-shake{0%,100%{transform:translateX(-1px)}50%{transform:translateX(1px)}}
@keyframes ch-ic{0%{opacity:0;transform:scale(.4)}6%{opacity:1;transform:scale(1)}30%{opacity:1;transform:scale(1)}36%{opacity:0;transform:scale(.6)}100%{opacity:0;transform:scale(.6)}}
@keyframes ch-zl{0%{opacity:0;transform:translate(0,8px) scale(.6)}20%{opacity:1}100%{opacity:0;transform:translate(-10px,-22px) scale(1.15)}}
/* berjalan */
.ch-walk .ch-body{animation:ch-stride .5s ease-in-out infinite}
.ch-walk .ch-legL{animation:ch-step .5s ease-in-out infinite}
.ch-walk .ch-legR{animation:ch-step .5s ease-in-out infinite reverse}
.ch-walk .ch-armL{animation:ch-swingL .5s ease-in-out infinite reverse}
.ch-walk .ch-armR{animation:ch-swingR .5s ease-in-out infinite reverse}
/* menoleh ke kanan-kiri */
.ch-look .ch-body{animation:ch-bob 3.2s ease-in-out infinite}
.ch-look .ch-pupil{animation:ch-scan 3.2s ease-in-out infinite}
.ch-look .ch-head{animation:ch-headscan 3.2s ease-in-out infinite}
/* joget */
.ch-dance .ch-body{animation:ch-groove .6s ease-in-out infinite}
.ch-dance .ch-armL{animation:ch-pumpL .6s ease-in-out infinite}
.ch-dance .ch-armR{animation:ch-pumpR .6s ease-in-out infinite}
.ch-dance .ch-legL{animation:ch-step .6s ease-in-out infinite}
.ch-dance .ch-legR{animation:ch-step .6s ease-in-out infinite reverse}
.ch-dance .ch-nod{animation:ch-headbob .6s ease-in-out infinite}
/* asyik dengar musik */
.ch-vibe .ch-body{animation:ch-sway 1.6s ease-in-out infinite}
.ch-vibe .ch-nod{animation:ch-headbob .8s ease-in-out infinite}
.ch-vibe .ch-armR{transform:rotate(-24deg)}
.ch-vibe .ch-armL{transform:rotate(24deg)}
/* peregangan */
.ch-stretch .ch-armL{transform:rotate(168deg)}
.ch-stretch .ch-armR{transform:rotate(-168deg)}
.ch-stretch .ch-nod{transform:rotate(-8deg)}
.ch-stretch .ch-body{animation:ch-stretch 2.8s ease-in-out infinite}
.ch-stretch .ch-yawn{animation:ch-yawn 2.8s ease-in-out infinite}
/* sedih */
.ch-sad .ch-body{transform:translateY(5px)}
.ch-sad .ch-nod{animation:ch-sob 1.3s ease-in-out infinite}
.ch-sad .ch-pupil{transform:translate(0,2.6px)}
.ch-sad .ch-armL{transform:rotate(-8deg)}
.ch-sad .ch-armR{transform:rotate(8deg)}
.ch-sad .ch-tear{animation:ch-tear 1.2s ease-in infinite}
.ch-note{opacity:0}
.ch-dance .ch-note,.ch-vibe .ch-note{animation:ch-q 2s ease-out infinite}
@keyframes ch-stride{0%,50%,100%{transform:translateY(0)}25%,75%{transform:translateY(-3px)}}
@keyframes ch-step{0%,100%{transform:rotate(-20deg)}50%{transform:rotate(20deg)}}
@keyframes ch-swingL{0%,100%{transform:rotate(-20deg)}50%{transform:rotate(20deg)}}
@keyframes ch-swingR{0%,100%{transform:rotate(20deg)}50%{transform:rotate(-20deg)}}
@keyframes ch-scan{0%,100%{transform:translate(0,0)}20%{transform:translate(-3.2px,0)}55%{transform:translate(3.2px,0)}80%{transform:translate(0,-1.5px)}}
@keyframes ch-headscan{0%,100%{transform:translate(0,0) rotate(0)}20%{transform:translate(-3px,0) rotate(-8deg)}55%{transform:translate(3px,0) rotate(8deg)}80%{transform:translate(0,-1px) rotate(0)}}
@keyframes ch-groove{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-6px) rotate(3deg)}}
@keyframes ch-pumpL{0%,100%{transform:rotate(150deg)}50%{transform:rotate(85deg)}}
@keyframes ch-pumpR{0%,100%{transform:rotate(-85deg)}50%{transform:rotate(-150deg)}}
@keyframes ch-headbob{0%,100%{transform:rotate(-6deg) translateY(0)}50%{transform:rotate(6deg) translateY(2px)}}
@keyframes ch-sway{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg)}}
@keyframes ch-stretch{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.06)}}
@keyframes ch-sob{0%,100%{transform:translateY(3px) rotate(-5deg)}50%{transform:translateY(6px) rotate(-7deg)}}
@keyframes ch-tear{0%{opacity:0;transform:translateY(-2px)}20%{opacity:1}100%{opacity:0;transform:translateY(13px)}}
@keyframes ch-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.5px)}}
@keyframes ch-blink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.08)}}
@keyframes ch-wave{0%,100%{transform:rotate(-132deg)}50%{transform:rotate(-168deg)}}
@keyframes ch-jump{0%,100%{transform:translateY(0) scale(1.04,.96)}12%{transform:translateY(0) scale(1,1)}50%{transform:translateY(-36px) scale(.97,1.03)}88%{transform:translateY(0) scale(1,1)}}
@keyframes ch-shadow{0%,100%{transform:scale(1)}50%{transform:scale(.7)}}
@keyframes ch-kick{0%,100%{transform:rotate(-18deg)}50%{transform:rotate(18deg)}}
@keyframes ch-flailL{0%,100%{transform:rotate(55deg)}50%{transform:rotate(95deg)}}
@keyframes ch-flailR{0%,100%{transform:rotate(-95deg)}50%{transform:rotate(-55deg)}}
@media (prefers-reduced-motion:reduce){.ch *{animation:none!important;transition:none!important}.ch-sleep .ch-z,.ch-dream .ch-z,.ch-daze .ch-q,.ch-dance .ch-note,.ch-vibe .ch-note,.ch-ic1{opacity:1}.ch-sleepy .ch-lid{transform:scaleY(.6)}.ch-sleepy .ch-yawn{transform:scale(1,.6)}}
`;

const SKIN = "#f6cfa8";
const HAIR = "#2a2f4a";

export default function Buddy({ mood, rootRef, scared }: { mood: Mood; rootRef?: RefObject<SVGSVGElement | null>; scared?: boolean }) {
  const asleep = mood === "sleep";
  const sleepy = mood === "sleepy";
  const happyEyes = mood === "jump" || mood === "vibe" || mood === "stretch";
  const bigSmile = mood === "smile" || mood === "wave" || mood === "jump" || mood === "dance" || mood === "vibe";
  const yawning = sleepy || mood === "stretch";
  const sad = mood === "sad";
  const dreaming = mood === "dream";
  const nightmare = mood === "nightmare";
  const closed = asleep || dreaming || nightmare;
  const surprised = mood === "lift" || mood === "wake";
  const browStyle = (side: "l" | "r"): CSSProperties | undefined => {
    const origin = side === "l" ? "49px 50px" : "71px 50px";
    if (mood === "daze" && side === "l") return { transform: "translateY(-3px) rotate(-6deg)", transformOrigin: origin };
    if (asleep) return { transform: "translateY(2px)" };
    if (dreaming) return { transform: "translateY(-1px)" };
    if (nightmare) return { transform: `translateY(-2px) rotate(${side === "l" ? -22 : 22}deg)`, transformOrigin: origin };
    if (sad) return { transform: `translateY(-1px) rotate(${side === "l" ? -16 : 16}deg)`, transformOrigin: origin };
    if (bigSmile || mood === "wake") return { transform: "translateY(-2px)" };
    return undefined;
  };
  const cloud = nightmare ? { fill: "#334155", stroke: "#94a3b8" } : { className: "fill-card stroke-accent" };
  return (
    <svg ref={rootRef} viewBox="0 0 120 170" width="104" height="148" className={`ch ch-${mood}`} style={{ "--lx": 0, "--ly": 0 } as CSSProperties} aria-hidden focusable="false">
      <style>{CSS}</style>
      <defs>
        <clipPath id="ch-clipL"><ellipse cx="49" cy="62" rx="7.5" ry="8.5" /></clipPath>
        <clipPath id="ch-clipR"><ellipse cx="71" cy="62" rx="7.5" ry="8.5" /></clipPath>
      </defs>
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
          <g className="ch-nod">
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
          <g fill="none" stroke={HAIR} strokeWidth="2.6" strokeLinecap="round">
            <path d="M42 51 Q49 48 56 51" style={browStyle("l")} />
            <path d="M64 51 Q71 48 78 51" style={browStyle("r")} />
          </g>

          {/* mata */}
          {happyEyes ? (
            <g fill="none" stroke="#1e293b" strokeWidth="3" strokeLinecap="round">
              <path d="M42 64 Q49 55 56 64" />
              <path d="M64 64 Q71 55 78 64" />
            </g>
          ) : closed ? (
            <g fill="none" stroke="#1e293b" strokeWidth={nightmare ? 3.4 : 2.8} strokeLinecap="round">
              <path d="M42 62 Q49 68 56 62" />
              <path d="M64 62 Q71 68 78 62" />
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
              {sleepy && (
                <g>
                  <g clipPath="url(#ch-clipL)"><rect className="ch-lid" x="40" y="50" width="18" height="16" fill={SKIN} /></g>
                  <g clipPath="url(#ch-clipR)"><rect className="ch-lid" x="62" y="50" width="18" height="16" fill={SKIN} /></g>
                </g>
              )}
            </g>
          )}

          {(bigSmile || dreaming) && (
            <g fill="#fb7185" opacity=".45">
              <circle cx="41" cy="73" r="4.2" />
              <circle cx="79" cy="73" r="4.2" />
            </g>
          )}

          {/* mulut */}
          {surprised ? (
            <ellipse cx="60" cy="78" rx={scared ? 5 : 4} ry={scared ? 6 : 5} fill="#7f1d1d" />
          ) : nightmare ? (
            <path d="M50 80 q2.5 -4 5 0 t5 0 t5 0 t5 0" fill="none" stroke="#7c2d12" strokeWidth="2.4" strokeLinecap="round" />
          ) : dreaming ? (
            <path d="M52 74 Q60 83 68 74" fill="none" stroke="#7c2d12" strokeWidth="2.6" strokeLinecap="round" />
          ) : yawning ? (
            <ellipse className="ch-yawn" cx="60" cy="80" rx="5" ry="6.5" fill="#7f1d1d" />
          ) : asleep ? (
            <g>
              <ellipse cx="60" cy="78" rx="2.6" ry="2.2" fill="#7f1d1d" />
              <circle className="ch-snore" cx="64" cy="76" r="6" fill="#bae6fd" fillOpacity=".75" stroke="#7dd3fc" strokeWidth="1" style={{ transformOrigin: "64px 76px" }} />
            </g>
          ) : sad ? (
            <path d="M52 80 Q60 72 68 80" fill="none" stroke="#7c2d12" strokeWidth="2.6" strokeLinecap="round" />
          ) : mood === "daze" ? (
            <path d="M55 77 L65 77" fill="none" stroke="#7c2d12" strokeWidth="2.6" strokeLinecap="round" />
          ) : bigSmile ? (
            <g>
              <path d="M49 71 Q60 74 71 71 Q69 87 60 87 Q51 87 49 71 Z" fill="#7f1d1d" />
              <path d="M51 72 Q60 75 69 72 L68.4 76.5 Q60 78.5 51.6 76.5 Z" fill="#fff" />
              <ellipse cx="60" cy="83.5" rx="5" ry="2.6" fill="#f87171" />
            </g>
          ) : (
            <path d="M52 75 Q62 80 69 72" fill="none" stroke="#7c2d12" strokeWidth="2.6" strokeLinecap="round" />
          )}
          {(nightmare || (mood === "wake" && scared)) && (
            <g>
              <path className="ch-sweat" d="M34 46 Q31 51 34 53 Q37 51 34 46 Z" fill="#7dd3fc" />
              <path className="ch-sweat" style={{ animationDelay: ".45s" }} d="M86 48 Q83 53 86 55 Q89 53 86 48 Z" fill="#7dd3fc" />
            </g>
          )}
          {sad && (
            <g>
              <path className="ch-tear" d="M43 70 Q40 75 43 77 Q46 75 43 70 Z" fill="#7dd3fc" />
              <path className="ch-tear" style={{ animationDelay: ".6s" }} d="M77 70 Q74 75 77 77 Q80 75 77 70 Z" fill="#7dd3fc" />
            </g>
          )}
          </g>
        </g>
      </g>

      {(dreaming || nightmare) && (
        <g className="ch-cloud" aria-hidden>
          <g {...cloud} strokeWidth="1.5">
            <circle cx="79" cy="34" r="3.2" />
            <circle cx="73" cy="42" r="2" />
            <path d="M86 24 C77 24 75 13 83 12 C83 3 95 0 101 6 C107 -1 121 3 119 13 C127 14 126 24 117 24 Z" />
          </g>
          {dreaming ? (
            <g>
              <g className="ch-ic ch-ic1" style={{ transformOrigin: "101px 13px" }}>
                <path d="M101 19 C93 13 93 7 97.5 7 C100 7 101 9 101 10 C101 9 102 7 104.5 7 C109 7 109 13 101 19 Z" fill="#f43f5e" />
              </g>
              <g className="ch-ic" style={{ transformOrigin: "101px 13px", animationDelay: "2s" }}>
                <polygon points="101.0,5.5 102.8,10.5 108.1,10.7 103.9,14.0 105.4,19.1 101.0,16.1 96.6,19.1 98.1,14.0 93.9,10.7 99.2,10.5" fill="#fbbf24" />
              </g>
              <g className="ch-ic" style={{ transformOrigin: "101px 13px", animationDelay: "4s" }}>
                <path d="M101 5 L103 11 L109 13 L103 15 L101 21 L99 15 L93 13 L99 11 Z" fill="#a78bfa" />
              </g>
            </g>
          ) : (
            <g>
              <g className="ch-ic ch-ic1" style={{ transformOrigin: "101px 13px" }}>
                <path d="M93 20 L93 11 C93 4 109 4 109 11 L109 20 L106 17.5 L103 20 L100 17.5 L97 20 L95.5 17.5 Z" fill="#f1f5f9" />
                <circle cx="97.5" cy="11" r="1.5" fill="#0f172a" />
                <circle cx="104.5" cy="11" r="1.5" fill="#0f172a" />
                <ellipse cx="101" cy="15" rx="1.6" ry="2" fill="#0f172a" />
              </g>
              <g className="ch-ic" style={{ transformOrigin: "101px 13px", animationDelay: "2s" }}>
                <polygon points="104,3 94,14 100,14 97,23 109,10 102,10" fill="#fbbf24" />
              </g>
              <g className="ch-ic" style={{ transformOrigin: "101px 13px", animationDelay: "4s" }}>
                <ellipse cx="101" cy="13" rx="8.5" ry="5.2" fill="#f1f5f9" />
                <circle cx="101" cy="13" r="3.4" fill="#dc2626" />
                <circle cx="101" cy="13" r="1.3" fill="#0f172a" />
              </g>
            </g>
          )}
        </g>
      )}
      {dreaming && (
        <g className="fill-accent" fontWeight="800" fontFamily="inherit">
          <text className="ch-z" x="34" y="34" fontSize="13">Z</text>
          <text className="ch-z ch-z2" x="26" y="22" fontSize="17">Z</text>
          <text className="ch-z ch-z3" x="18" y="8" fontSize="22">Z</text>
        </g>
      )}
      {(mood === "dance" || mood === "vibe") && (
        <g className="fill-accent" fontWeight="800" fontFamily="inherit">
          <text className="ch-note" x="92" y="40" fontSize="16">♪</text>
          <text className="ch-note" x="14" y="32" fontSize="14" style={{ animationDelay: ".9s" }}>♫</text>
        </g>
      )}
      {mood === "daze" && (
        <g className="fill-accent" fontWeight="800" fontFamily="inherit">
          <text className="ch-q" x="90" y="30" fontSize="20">?</text>
          <text className="ch-q" x="20" y="22" fontSize="14" style={{ animationDelay: "1.2s" }}>?</text>
        </g>
      )}
      {asleep && (
        <g className="fill-accent" fontWeight="800" fontFamily="inherit">
          <text className="ch-z" x="88" y="34" fontSize="13">Z</text>
          <text className="ch-z ch-z2" x="96" y="22" fontSize="17">Z</text>
          <text className="ch-z ch-z3" x="104" y="8" fontSize="22">Z</text>
        </g>
      )}
      {mood === "wake" && (
        <text className="ch-pop" x="60" y="16" fontSize="26" fontWeight="800" fontFamily="inherit" textAnchor="middle" fill="#ef4444" style={{ transformOrigin: "60px 12px" }}>!</text>
      )}
    </svg>
  );
}