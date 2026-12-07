"use client";

import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { animate, stagger } from 'motion';
import { COMPANY } from '../../content/company';

/* Open Peeps (CC0) crowd illustrations */
const ASSET = (id: string) =>
  `https://wbarljqnwyapytycfglm.supabase.co/storage/v1/object/public/canvas_assets/c5b084d7-d978-4942-8775-19c92226e9c1/${id}.svg`;

const PEEPS = [
  '381d6479-f5b5-49ca-82f3-474c87c62996',
  '9df39fca-20db-4273-bf7e-488d04a13321',
  '3c8ee64a-67b3-4a2c-84d5-c665c725e7c5',
  '3ccafa92-f479-4885-a6fb-0af92993b7f6',
  '735686b6-9bd5-4ab1-9fe6-59c50b5e2eb0',
  '3f775475-8920-4f55-b7c1-16bf192a0b1f',
  'b56ceaf5-7fb3-40a2-bb1a-d41c547c71ca',
  '4bd0452d-b321-4488-b57a-0c52dc73ceb1',
  '5d3553c5-a46f-4238-bcb5-02ff60b0f907',
  '6669baf9-e6d8-476b-abd4-e3d52517aee8',
  '2a2fffcb-9e4e-4610-a2ec-c2c334e29001',
  '742a5c0b-c77f-4ab3-96eb-dbca387f5ff8',
  'da0b3073-d6fd-46d2-a1f6-747fbfedf2b1',
  'd9738cd5-9685-47c4-9eab-e004c4d83776',
  '706557e0-8408-4b07-bcab-2968cf4c493e',
  '45a054f3-181d-4746-983d-12be5078e2f0',
  '38ab3806-883c-4868-9198-a1db96941d06',
  '6a165ed6-e6e5-4695-9aff-bd2cd51c4b1e',
  'c5d7e55b-3899-4297-8632-a5f6a186ac05',
  '25b3470e-e046-42f5-9b36-591d37e72d28',
].map(ASSET);

const PEEP_FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 160" fill="none">' +
      '<circle cx="60" cy="46" r="22" fill="#19201C" stroke="#F7F6F2" stroke-width="2.5"/>' +
      '<path d="M24 148c2-34 18-52 36-52s34 18 36 52" fill="#19201C" stroke="#F7F6F2" stroke-width="2.5" stroke-linecap="round"/>' +
    '</svg>',
  );

export type Reach = {
  tag: string;
  tc: 'caution' | 'route' | 'plain';
  signal: string;
  lab: string;
  line: string;
  rtag: string;
  rc: 'caution' | 'route' | 'plain';
  reply: string;
};

const FLC_DEFAULT_DATA: Reach[] = [
  {
    tag: 'Patient Education',
    tc: 'route',
    signal: 'Healthcare Awareness across communities',
    lab: '360° Media',
    line: 'Integrated Campaigns · Video & Animation',
    rtag: 'Educate',
    rc: 'route',
    reply: 'Clear medical narratives across every touchpoint',
  },
  {
    tag: 'Doctor Engagement',
    tc: 'route',
    signal: 'Clinician expertise in regional languages',
    lab: 'Broadcast',
    line: 'Television & Broadcast · Radio & Podcasts',
    rtag: 'Empower',
    rc: 'plain',
    reply: 'Health bytes & panel dialogue nationwide',
  },
  {
    tag: 'Print & Publishing',
    tc: 'caution',
    signal: 'Editorial authority for doctors & readers',
    lab: 'Editorial',
    line: 'Print & Publishing · Ask Your Doctor',
    rtag: 'Engage',
    rc: 'route',
    reply: 'Branded healthcare books & practice guides',
  },
  {
    tag: 'Digital & Social Media',
    tc: 'route',
    signal: 'Geo-targeted local health storytelling',
    lab: 'Digital',
    line: 'Digital & Social Media · Regional Reach',
    rtag: 'Educate',
    rc: 'plain',
    reply: 'Authentic clinician visibility & webinars',
  },
  {
    tag: 'Cinema Activations',
    tc: 'caution',
    signal: 'Pre-feature screens & QR journeys',
    lab: 'Experiential',
    line: 'Cinema Activations · Foyer Engagement',
    rtag: 'Engage',
    rc: 'route',
    reply: 'Big-screen stories linked to mobile resources',
  },
  {
    tag: 'On-Ground Activations',
    tc: 'route',
    signal: 'Walkathons, CPR camps & wellness drives',
    lab: 'Community',
    line: 'On-Ground Activations · Customised Engagement',
    rtag: 'Empower',
    rc: 'route',
    reply: 'Doctors and citizens united in action',
  },
];

const HERO_CSS = `
.flc-rch {
  --base: #0B0E0C;
  --surface: #131815;
  --surface-2: #19201C;
  --ac: 90, 168, 85;
  --route: #5AA855;
  --route2: #4B9347;
  --tint: rgba(75, 147, 71, 0.18);
  --rline: rgba(90, 168, 85, 0.24);
  --panel: rgba(19, 24, 21, 0.94);
  --ink: #F7F6F2;
  --ink2: #C8CEC9;
  --muted: #A2ABA5;
  position: relative;
  width: 100%;
  overflow: hidden;
  background: var(--base);
  color: var(--ink);
}
.flc-rch, .flc-rch * {
  box-sizing: border-box;
}
.flc-rch .flc-rch-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(ellipse 72% 48% at 50% 68%, rgba(75, 147, 71, 0.11), transparent 72%),
    radial-gradient(ellipse 46% 32% at 50% 14%, rgba(90, 168, 85, 0.06), transparent 70%);
}
.flc-rch .flc-rch-grain {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.035;
  pointer-events: none;
}
.flc-rch .w {
  display: inline-block;
}
.flc-rch .ph {
  position: relative;
  white-space: nowrap;
}
.flc-rch .ph::after {
  content: "";
  position: absolute;
  z-index: -1;
  left: -0.05em;
  right: -0.05em;
  bottom: 0.06em;
  height: 0.24em;
  border-radius: 0.08em;
  background: var(--rline);
  transform: scaleX(0);
  transform-origin: 0 50%;
  opacity: 0;
}
.flc-rch .ph.hit::after {
  animation: flc-rch-mark 1.8s cubic-bezier(0.5, 0, 0.2, 1);
}
.flc-rch .ph.lit::after {
  transform: none;
  opacity: 1;
}
@keyframes flc-rch-mark {
  0% { transform: scaleX(0); opacity: 1; }
  28% { transform: scaleX(1); opacity: 1; }
  76% { transform: scaleX(1); opacity: 1; }
  100% { transform: scaleX(1); opacity: 0; }
}
.flc-rch .flc-stage {
  position: relative;
  width: 100%;
  height: 350px;
  overflow: hidden;
}
@media (min-width: 640px) {
  .flc-rch .flc-stage {
    height: 400px;
  }
}
@media (min-width: 1024px) {
  .flc-rch .flc-stage {
    height: 440px;
  }
}
.flc-rch .fx {
  position: absolute;
  z-index: 3;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.flc-rch .beacon {
  position: absolute;
  z-index: 5;
  left: 50%;
  top: 16px;
  width: 54px;
  height: 54px;
  margin-left: -27px;
}
.flc-rch .btile {
  width: 100%;
  height: 100%;
  border-radius: 16px;
  background: linear-gradient(180deg, #19221C 0%, #111613 100%);
  border: 1px solid rgba(90, 168, 85, 0.42);
  display: grid;
  place-items: center;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.12),
    0 0 0 6px rgba(19, 24, 21, 0.72),
    0 0 0 7px rgba(var(--ac), 0.18),
    0 18px 34px -12px rgba(var(--ac), 0.65);
}
.flc-rch .compose {
  position: absolute;
  z-index: 5;
  left: 50%;
  top: 82px;
  pointer-events: none;
}
.flc-rch .cen {
  position: absolute;
  left: 0;
  top: 0;
  transform: translateX(-50%);
  width: max-content;
  max-width: calc(100vw - 24px);
}
.flc-rch .cbox {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 30px;
  padding: 0 13px 0 5px;
  border-radius: 999px;
  background: rgba(19, 24, 21, 0.94);
  border: 1px solid rgba(247, 246, 242, 0.14);
  box-shadow: 0 14px 30px -14px rgba(0, 0, 0, 0.75);
  color: var(--ink);
  font-size: 12.5px;
  white-space: nowrap;
  transform: scale(0);
  transform-origin: 50% 0;
}
.flc-rch .cbox .lab {
  height: 20px;
  padding: 0 8px;
  border-radius: 999px;
  background: var(--tint);
  border: 1px solid rgba(90, 168, 85, 0.28);
  color: #8CD287;
  font: 500 11px/18px "JetBrains Mono", ui-monospace, monospace;
}
.flc-rch .cbox .txt {
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: min(62vw, 320px);
}
.flc-rch .caret {
  width: 1.5px;
  height: 13px;
  margin-left: -4px;
  background: var(--route);
  animation: flc-rch-blink 1s steps(1) infinite;
}
@keyframes flc-rch-blink {
  50% { opacity: 0; }
}
.flc-rch .crowd {
  position: absolute;
  z-index: 2;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}
.flc-rch .pw {
  position: absolute;
  left: 0;
}
.flc-rch .pe {
  width: 100%;
  height: 100%;
  will-change: transform;
  transform-origin: 50% 88%;
}
.flc-rch .hp {
  position: relative;
  width: 100%;
  height: 100%;
}
.flc-rch .pw img {
  display: block;
  width: 100%;
  height: 100%;
  transition: filter 0.45s, opacity 0.45s, transform 0.5s cubic-bezier(0.3, 1.6, 0.5, 1);
}
.flc-rch .ok {
  position: absolute;
  left: 64%;
  top: 8%;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--route2);
  box-shadow: 0 0 0 2px #0B0E0C, 0 6px 14px -4px rgba(var(--ac), 0.75);
  display: grid;
  place-items: center;
  transform: scale(0);
  transition: transform 0.45s cubic-bezier(0.3, 1.7, 0.5, 1);
}
.flc-rch .ok svg {
  width: 12px;
  height: 12px;
}
.flc-rch .pw.done .ok {
  transform: scale(1);
}
.flc-rch .tip {
  position: absolute;
  z-index: 4;
  left: 0;
  top: 0;
  pointer-events: none;
  will-change: transform;
}
.flc-rch .tip .cen {
  top: auto;
  bottom: 0;
}
.flc-rch .tbox {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 12px 0 6px;
  border-radius: 10px;
  background: var(--panel);
  border: 1px solid rgba(247, 246, 242, 0.14);
  box-shadow: 0 18px 40px -14px rgba(0, 0, 0, 0.7), 0 2px 6px -2px rgba(0, 0, 0, 0.4);
  color: var(--ink);
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
  transform: scale(0);
  transform-origin: 50% 100%;
}
.flc-rch .tbox::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -5px;
  width: 9px;
  height: 9px;
  margin-left: -5px;
  background: #131815;
  border-right: 1px solid rgba(247, 246, 242, 0.14);
  border-bottom: 1px solid rgba(247, 246, 242, 0.14);
  transform: rotate(45deg);
}
.flc-rch .tbox.reply {
  font-weight: 500;
}
.flc-rch .tg {
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 7px;
  border-radius: 6px;
  font-size: 11.5px;
  font-weight: 600;
}
.flc-rch .tg.caution {
  color: #E7D19A;
  background: rgba(210, 198, 166, 0.14);
}
.flc-rch .tg.route {
  color: #8CD287;
  background: rgba(90, 168, 85, 0.2);
}
.flc-rch .tg.plain {
  color: #F7F6F2;
  background: rgba(247, 246, 242, 0.1);
}
@media (max-width: 639px) {
  .flc-rch .tbox {
    max-width: 82vw;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 11.5px;
    height: 32px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .flc-rch * {
    animation: none !important;
    transition: none !important;
  }
}
`;

interface PeepEntity {
  el: HTMLDivElement;
  pe: HTMLElement;
  hp: HTMLElement;
  img: HTMLImageElement;
  t: number;
  depth: number;
  w: number;
  h: number;
  dir: number;
  speed: number;
  x: number;
  v: number;
  state: 'walk' | 'locked' | 'read';
  reached: boolean;
  ph: number;
  f: number;
  bob: number;
  px: number;
}

interface SignalSlot {
  tip: HTMLDivElement;
  box: HTMLDivElement;
  p: PeepEntity | null;
  d?: Reach;
  t0: number;
  st: number;
  ly: number;
  hx: number;
  ty: number;
}

export interface ColdEmailCrowdHeroProps {
  data?: Reach[];
  className?: string;
}

export function ColdEmailCrowdHero({
  data = FLC_DEFAULT_DATA,
  className = '',
}: ColdEmailCrowdHeroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    const $root = (s: string) => root.querySelector(s) as HTMLElement | null;
    const $stage = (s: string) => stage.querySelector(s) as HTMLElement | null;

    const frozen =
      Boolean(navigator.webdriver) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const A: typeof animate | null = frozen ? null : animate;

    let seed = frozen ? 11 : (Math.random() * 1e9) | 0;
    const rnd = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const ease = (k: number) =>
      k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;

    const fx = $stage('.fx') as HTMLCanvasElement | null;
    const crowd = $stage('.crowd');
    const btile = $stage('.btile');
    const cbox = $stage('.cbox');
    const clab = $stage('.cbox .lab');
    const ctxt = $stage('.cbox .txt');
    if (!fx || !crowd || !btile || !cbox || !clab || !ctxt) return;

    const rawG = fx.getContext('2d');
    if (!rawG) return;

    const ctx: CanvasRenderingContext2D = rawG;
    const composeEl: HTMLElement = cbox;
    const labelEl: HTMLElement = clab;
    const textEl: HTMLElement = ctxt;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = stage.clientWidth || window.innerWidth;
    let H = stage.clientHeight || 400;
    let BY = 43;
    let TOP = Math.round(H * 0.34);
    let BH = Math.max(200, H - TOP);
    let charScale = 1;

    const syncStageMetrics = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = stage.clientWidth || window.innerWidth;
      H = stage.clientHeight || 400;
      BY = 43;
      TOP = Math.round(H * 0.34);
      BH = Math.max(200, H - TOP);
      charScale = W < 640 ? 0.66 : W < 1024 ? 0.84 : 1;
      crowd.style.top = `${TOP}px`;
      crowd.style.height = `${BH}px`;
      fx.width = W * dpr;
      fx.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    syncStageMetrics();

    let resizeRaf = 0;
    const ro = new ResizeObserver(() => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        syncStageMetrics();
      });
    });
    ro.observe(stage);

    /* FLC green accent derived from theme CSS variables */
    const AC =
      getComputedStyle(root).getPropertyValue('--ac').trim() || '90, 168, 85';
    const COL = `rgb(${AC})`;
    const al = (o: number) => `rgba(${AC}, ${o})`;

    /* Crowd setup: subtle dark depth fading for background peeps */
    const P: PeepEntity[] = [];
    crowd.innerHTML = '';

    const fadeFilter = (p: PeepEntity) =>
      `blur(${Math.max(0, (74 - p.t) * 0.045).toFixed(2)}px) brightness(${(
        0.42 +
        0.34 * p.depth
      ).toFixed(2)}) contrast(0.95)`;

    const fadeOpacity = (p: PeepEntity) => (0.48 + 0.34 * p.depth).toFixed(2);

    function place(p: PeepEntity, anywhere: boolean) {
      p.t = 28 + rnd() * 56;
      p.depth = (p.t - 28) / 56;
      p.w = (128 + (p.t - 28) * 2.35) * charScale;
      p.h = p.w * 1.35;
      p.dir = rnd() < 0.5 ? 1 : -1;
      p.speed = 104 / (12 + rnd() * 26);
      p.x = anywhere ? -4 + rnd() * 108 : p.dir > 0 ? -10 : 110;
      p.v = 1;
      p.state = 'walk';
      p.reached = false;
      p.ph = rnd() * 6.283;
      p.f = 1.5 + p.speed * 0.22;
      p.bob = 0;
      p.px = (p.x / 100) * W;
      p.el.className = 'pw';
      p.el.style.cssText = `top:${p.t.toFixed(2)}%;width:${p.w.toFixed(
        1,
      )}px;height:${p.h.toFixed(1)}px;z-index:${p.t | 0}`;
      p.img.src = PEEPS[(rnd() * PEEPS.length) | 0];
      p.img.style.filter = fadeFilter(p);
      p.img.style.opacity = fadeOpacity(p);
      p.img.style.transform = `scaleX(${p.dir})`;
    }

    const crowdCount = W < 640 ? 18 : W < 1024 ? 28 : 40;
    for (let i = 0; i < crowdCount; i++) {
      const el = document.createElement('div');
      el.innerHTML =
        '<div class="pe"><div class="hp"><img alt="" draggable="false" decoding="async"><i class="ok"><svg viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></div></div>';
      crowd.appendChild(el);
      const pe = el.firstChild as HTMLElement;
      const hp = pe.firstChild as HTMLElement;
      const img = el.querySelector('img') as HTMLImageElement;
      img.onerror = () => {
        if (img.src !== PEEP_FALLBACK_SVG) {
          img.src = PEEP_FALLBACK_SVG;
        }
      };
      const p: PeepEntity = {
        el,
        pe,
        hp,
        img,
        t: 50,
        depth: 0.5,
        w: 160,
        h: 216,
        dir: 1,
        speed: 5,
        x: 50,
        v: 1,
        state: 'walk',
        reached: false,
        ph: 0,
        f: 2,
        bob: 0,
        px: W / 2,
      };
      place(p, true);
      P.push(p);
    }

    const head = (p: PeepEntity): [number, number] => [
      p.px,
      TOP + (BH * p.t) / 100 - p.h / 2 + p.h * 0.3 + p.bob,
    ];

    /* Three simultaneous communication arcs */
    const S: SignalSlot[] = [0, 1, 2].map(() => {
      const tip = document.createElement('div');
      tip.className = 'tip';
      tip.innerHTML = '<div class="cen"><div class="tbox"></div></div>';
      stage.appendChild(tip);
      return {
        tip,
        box: tip.querySelector('.tbox') as HTMLDivElement,
        p: null,
        t0: 0,
        st: 0,
        ly: 0,
        hx: 0,
        ty: 0,
      };
    });

    let comp: { d: Reach; t0: number; n: number } | null = null;

    const pop = (el: HTMLElement, on: boolean) => {
      if (A) {
        A(
          el,
          { scale: on ? [0, 1] : [1, 0], opacity: on ? [0, 1] : [1, 0] },
          on
            ? { type: 'spring', stiffness: 420, damping: 22 }
            : { duration: 0.2 },
        );
      } else {
        el.style.transform = `scale(${on ? 1 : 0})`;
        el.style.opacity = on ? '1' : '0';
      }
    };

    const flip = (s: SignalSlot) => {
      const d = s.d;
      if (!d) return;
      const set = () => {
        s.box.className = 'tbox reply';
        s.box.innerHTML = `<span class="tg ${d.rc}">${d.rtag}</span>${d.reply}`;
      };
      if (A) {
        A(s.box, { rotateX: [0, 90] }, { duration: 0.14, ease: 'easeIn' }).then(
          () => {
            set();
            A(
              s.box,
              { rotateX: [-90, 0] },
              { type: 'spring', stiffness: 480, damping: 20 },
            );
          },
        );
      } else {
        set();
      }
    };

    const hop = (p: PeepEntity) => {
      if (A) {
        A(
          p.hp,
          { y: [0, -22 * charScale, 0], scale: [1, 1.06, 1] },
          { duration: 0.6, ease: [0.3, 0, 0.3, 1] },
        );
      }
    };

    const bump = (k: number) => {
      if (A) {
        A(btile, { scale: [1, k, 1] }, { duration: 0.45, ease: [0.3, 0, 0.2, 1] });
      }
    };

    const hit = (cls: string) => {
      if (frozen) return;
      const e = $root('.' + cls);
      if (!e) return;
      e.classList.remove('hit');
      void e.offsetWidth;
      e.classList.add('hit');
    };

    let side = 1;
    let di = 0;
    let nextAt = 0.55;

    function pick() {
      const act = S.filter((s) => s.p).map((s) => s.p!.px);
      const cx = W / 2;
      const minSpacing = W < 640 ? 180 : 340;
      const margin = W < 640 ? 0.2 : 0.14;
      const ok = (p: PeepEntity) => {
        if (p.state !== 'walk' || p.reached || p.t < 42) return false;
        const f = p.px + ((p.dir * p.speed) / 100) * W * 2.2;
        return (
          p.px > W * margin &&
          p.px < W * (1 - margin) &&
          f > W * (margin * 0.8) &&
          f < W * (1 - margin * 0.8) &&
          Math.abs(p.px - cx) > (W < 640 ? 60 : 110) &&
          act.every((a) => Math.abs(a - p.px) > minSpacing)
        );
      };
      let c = P.filter(ok);
      const pref = c.filter((p) => (p.px - cx) * side > 0);
      if (pref.length) c = pref;
      if (!c.length) return null;
      side = -side;
      return c[(rnd() * c.length) | 0];
    }

    function start(now: number) {
      const s = S.find((slot) => !slot.p);
      if (!s) {
        nextAt = now + 0.2;
        return;
      }
      const p = pick();
      if (!p) {
        nextAt = now + 0.3;
        return;
      }
      s.p = p;
      s.d = data[di++ % data.length];
      s.t0 = now;
      s.st = 0;
      s.ly = 0;
      nextAt = now + (W < 640 ? 2.8 : 2.3);
      p.state = 'locked';
      p.el.style.zIndex = '200';
      p.img.style.filter = 'none';
      p.img.style.opacity = '1';
      p.img.style.transform = `scaleX(${p.dir}) scale(1.07)`;
    }

    const packet = (x: number, y: number, rot: number, sc: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.scale(sc, sc);
      ctx.globalAlpha = 1;
      ctx.setLineDash([]);
      ctx.shadowColor = al(0.65);
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#131815';
      ctx.strokeStyle = COL;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 8.5, 0, 6.2832);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.stroke();
      ctx.fillStyle = '#F7F6F2';
      ctx.beginPath();
      ctx.arc(0, 0, 3.2, 0, 6.2832);
      ctx.fill();
      ctx.restore();
    };

    function drawReach(
      s: SignalSlot,
      a: number,
      now: number,
      hx: number,
      hy: number,
    ) {
      const p = s.p;
      if (!p) return;
      const P0: [number, number] = [W / 2, BY];
      const P1: [number, number] = [
        (P0[0] + hx) / 2,
        Math.min(BY, hy) - (18 + Math.abs(hx - P0[0]) * 0.05),
      ];
      const B = (u: number): [number, number] => {
        const v = 1 - u;
        return [
          v * v * P0[0] + 2 * v * u * P1[0] + u * u * hx,
          v * v * P0[1] + 2 * v * u * P1[1] + u * u * hy,
        ];
      };
      const seg = (u0: number, u1: number, n: number) => {
        ctx.beginPath();
        for (let i = 0; i <= n; i++) {
          const q = B(u0 + ((u1 - u0) * i) / n);
          if (i) ctx.lineTo(q[0], q[1]);
          else ctx.moveTo(q[0], q[1]);
        }
        ctx.stroke();
      };
      ctx.strokeStyle = COL;
      ctx.lineCap = 'round';

      if (a < 3.75) {
        const R = p.w * 0.27;
        const k = Math.min(1, a / 0.5);
        const e = 1 - Math.pow(1 - k, 3);
        ctx.save();
        ctx.translate(hx, hy);
        ctx.rotate(now * 1.2);
        ctx.globalAlpha = 0.9 * k;
        ctx.lineWidth = 2;
        ctx.setLineDash([R * 0.5, R * 0.285]);
        ctx.beginPath();
        ctx.arc(0, 0, R * (2.2 - 1.2 * e), 0, 6.2832);
        ctx.stroke();
        ctx.restore();
      }

      if (a < 6.2) {
        ctx.save();
        ctx.lineWidth = 1.25;
        if (a < 3.75) {
          ctx.globalAlpha = 0.6;
          ctx.setLineDash([3, 6]);
          ctx.lineDashOffset = -now * 24;
          seg(0, Math.min(1, a / 0.6), 28);
        } else {
          ctx.globalAlpha = 0.4 * Math.min(1, (6.2 - a) / 0.4);
          seg(0, 1, 28);
        }
        ctx.restore();
      }

      if (a >= 2.9 && a < 3.75) {
        const u = ease((a - 2.9) / 0.85);
        ctx.save();
        ctx.shadowColor = al(0.85);
        ctx.shadowBlur = 14;
        for (let i = 0; i < 14; i++) {
          const u1 = u - (0.46 * i) / 14;
          const u0 = u - (0.46 * (i + 1)) / 14;
          if (u1 <= 0) break;
          const f = 1 - i / 14;
          ctx.globalAlpha = f * 0.22;
          ctx.lineWidth = 14 * f;
          seg(Math.max(0, u0), u1, 3);
          ctx.globalAlpha = f * 0.95;
          ctx.lineWidth = 5 * f + 1;
          seg(Math.max(0, u0), u1, 3);
        }
        ctx.restore();
        const q = B(u);
        const q2 = B(Math.min(1, u + 0.02));
        const dx = q2[0] - q[0];
        packet(
          q[0],
          q[1],
          Math.atan2(q2[1] - q[1], Math.abs(dx) || 1e-6) * (dx >= 0 ? 1 : -1) * 0.6,
          Math.min(1, (a - 2.9) / 0.15),
        );
      }

      if (a >= 3.75 && a < 4.4) {
        const k = (a - 3.75) / 0.65;
        const e = 1 - Math.pow(1 - k, 3);
        ctx.save();
        ctx.globalAlpha = 1 - k;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(hx, hy, p.w * 0.2 + e * p.w * 0.32, 0, 6.2832);
        ctx.stroke();
        ctx.lineWidth = 2;
        for (let i = 0; i < 10; i++) {
          const an = (i / 10) * 6.2832 + s.t0;
          const r0 = p.w * 0.3 + e * p.w * 0.22;
          const r1 = r0 + 12 * (1 - k);
          ctx.beginPath();
          ctx.moveTo(hx + Math.cos(an) * r0, hy + Math.sin(an) * r0);
          ctx.lineTo(hx + Math.cos(an) * r1, hy + Math.sin(an) * r1);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (a >= 5.3 && a < 6) {
        const u = 1 - ease((a - 5.3) / 0.7);
        ctx.save();
        for (let i = 0; i < 8; i++) {
          const u0 = u + (0.22 * i) / 8;
          const u1 = u + (0.22 * (i + 1)) / 8;
          if (u0 >= 1) break;
          ctx.globalAlpha = (1 - i / 8) * 0.7;
          ctx.lineWidth = 3 * (1 - i / 10);
          seg(u0, Math.min(1, u1), 3);
        }
        const q = B(u);
        ctx.globalAlpha = 1;
        ctx.shadowColor = al(0.85);
        ctx.shadowBlur = 12;
        ctx.fillStyle = COL;
        ctx.beginPath();
        ctx.arc(q[0], q[1], 6, 0, 6.2832);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#F7F6F2';
        ctx.beginPath();
        ctx.arc(q[0], q[1], 2.4, 0, 6.2832);
        ctx.fill();
        ctx.restore();
      }
    }

    let mx = 0;
    let tmx = 0;
    const onMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      if (rect.width > 0) {
        tmx = (e.clientX - rect.left) / rect.width - 0.5;
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    function tick(now: number, dt: number, draw: boolean) {
      mx += (tmx - mx) * Math.min(1, dt * 4);
      for (const p of P) {
        const tv = p.state === 'walk' ? 1 : p.state === 'locked' ? 0.45 : 0;
        p.v += (tv - p.v) * Math.min(1, dt * 5);
        p.x += p.dir * p.speed * p.v * dt;
        if ((p.x > 111 || p.x < -11) && p.state === 'walk') {
          place(p, false);
        }
        const s = Math.sin(now * Math.PI * p.f + p.ph);
        p.bob = -Math.abs(s) * (1.5 + 2.5 * p.depth) * p.v;
        p.px = (p.x / 100) * W - mx * p.depth * W * 0.02;
        if (draw) {
          p.pe.style.transform = `translate3d(${(p.px - p.w / 2).toFixed(
            1,
          )}px,${(-p.h / 2 + p.bob).toFixed(1)}px,0) rotate(${(
            s *
            0.7 *
            p.v
          ).toFixed(2)}deg)`;
        }
      }

      if (now >= nextAt) start(now);
      if (draw) ctx.clearRect(0, 0, W, H);

      for (const s of S) {
        if (!s.p) continue;
        const a = now - s.t0;
        const p = s.p;
        const d = s.d!;
        if (s.st < 1 && a >= 0.9) {
          s.st = 1;
          s.box.className = 'tbox';
          s.box.innerHTML = `<span class="tg ${d.tc}">${d.tag}</span>${d.signal}`;
          pop(s.box, true);
        }
        if (s.st < 2 && a >= 1.8) {
          s.st = 2;
          comp = { d, t0: now, n: -1 };
          labelEl.textContent = d.lab;
          textEl.textContent = '';
          pop(composeEl, true);
        }
        if (s.st < 3 && a >= 2.9) {
          s.st = 3;
          if (comp && comp.d === d) {
            pop(composeEl, false);
            comp = null;
          }
          bump(1.14);
          hit('p1');
        }
        if (s.st < 4 && a >= 3.75) {
          s.st = 4;
          p.state = 'read';
          p.reached = true;
          p.img.style.filter = `drop-shadow(0 0 14px ${al(0.65)})`;
          p.img.style.opacity = '1';
          hop(p);
        }
        if (s.st < 5 && a >= 4.45) {
          s.st = 5;
          flip(s);
          hit('p2');
        }
        if (s.st < 6 && a >= 6) {
          s.st = 6;
          bump(1.08);
          p.el.classList.add('done');
        }
        if (s.st < 7 && a >= 6.7) {
          s.st = 7;
          pop(s.box, false);
          p.state = 'walk';
          p.el.style.zIndex = String(p.t | 0);
          p.img.style.transform = `scaleX(${p.dir})`;
          p.img.style.filter = `drop-shadow(0 0 8px ${al(0.42)})`;
        }
        if (a >= 7.1) {
          s.p = null;
          continue;
        }
        if (draw) {
          const [hx, hy] = head(p);
          const safeX = Math.max(120, Math.min(W - 120, hx));
          s.hx = hx;
          s.ty = Math.max(118, hy - p.h * 0.2 - 12);
          let lift = 0;
          for (const o of S) {
            if (
              o !== s &&
              o.p &&
              o.t0 < s.t0 &&
              Math.abs(o.hx - hx) < 320 &&
              Math.abs(o.ty - s.ty) < 46
            ) {
              lift = -44;
            }
          }
          s.ly += (lift - s.ly) * Math.min(1, dt * 8);
          s.tip.style.transform = `translate(${safeX.toFixed(1)}px,${Math.max(
            98,
            s.ty + s.ly,
          ).toFixed(1)}px)`;
          drawReach(s, a, now, hx, hy);
        }
      }

      if (comp) {
        const L = comp.d.line;
        const n = Math.ceil(Math.min(1, (now - comp.t0) / 0.8) * L.length);
        if (n !== comp.n) {
          comp.n = n;
          textEl.textContent = L.slice(0, n);
        }
      }
    }

    let raf = 0;
    if (frozen) {
      let i = 0;
      for (; i < 1500; i++) {
        tick(i / 60, 1 / 60, false);
        if (
          i > 420 &&
          S.filter((s) => s.p).length > 1 &&
          S.some((s) => s.p && i / 60 - s.t0 > 3.32 && i / 60 - s.t0 < 3.4)
        ) {
          break;
        }
      }
      tick(i / 60, 0, true);
      $root('.p1')?.classList.add('lit');
      $root('.p2')?.classList.add('lit');
    } else {
      animate(
        root.querySelectorAll('h1 .w'),
        { opacity: [0, 1], y: [24, 0], filter: ['blur(8px)', 'blur(0px)'] },
        { duration: 0.85, ease: [0.2, 0.7, 0.2, 1], delay: stagger(0.08) },
      );
      animate(
        root.querySelectorAll('.kick, .lead, .ctas'),
        { opacity: [0, 1], y: [14, 0] },
        { duration: 0.75, ease: [0.2, 0.7, 0.2, 1], delay: stagger(0.1, { startDelay: 0.2 }) },
      );
      animate(
        btile,
        { scale: [0, 1] },
        { type: 'spring', stiffness: 300, damping: 16, delay: 0.5 },
      );
      animate(crowd, { opacity: [0, 1] }, { duration: 0.8 });

      let last = performance.now();
      let now = 0;
      const loop = (ms: number) => {
        const dt = Math.min(0.25, Math.max(0, (ms - last) / 1000));
        last = ms;
        now += dt;
        tick(now, dt, true);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      S.forEach((s) => s.tip.remove());
      crowd.innerHTML = '';
    };
  }, [data]);

  return (
    <section
      ref={rootRef}
      aria-label="Four Leaf Clover Media Solutions LLP — Educate, Empower, Engage"
      className={`flc-rch border-b border-[#F7F6F2]/10 ${className}`}
    >
      <style>{HERO_CSS}</style>

      {/* Subtle dark atmospheric illumination + film grain */}
      <div className="flc-rch-glow" aria-hidden="true" />
      <svg className="flc-rch-grain" aria-hidden="true">
        <filter id="flc-rch-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".8"
            numOctaves={2}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#flc-rch-noise)" />
      </svg>

      {/* Editorial Hero Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 pt-12 pb-6 text-center sm:px-6 sm:pt-14 lg:px-8 lg:pt-16">
        <p className="kick inline-flex items-center justify-center gap-2.5 text-xs font-medium tracking-[0.18em] text-[#5AA855] uppercase">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#5AA855] shadow-[0_0_0_4px_rgba(90,168,85,0.18)]"
            aria-hidden="true"
          />
          <span>FOUR LEAF CLOVER MEDIA SOLUTIONS LLP</span>
        </p>

        <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-[#F7F6F2] text-balance sm:text-6xl lg:text-[4.5rem] leading-[1.04]">
          <span className="ph p1">
            <span className="w">EDUCATE.</span>
          </span>
          <br />
          <span className="w">EMPOWER.</span>{' '}
          <span className="ph p2">
            <em className="font-normal italic text-[#5AA855]">
              <span className="w">ENGAGE.</span>
            </em>
          </span>
        </h1>

        <p className="lead mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#A2ABA5] sm:text-lg">
          {COMPANY.heroSubheadline}
        </p>

        <div className="ctas mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#4B9347] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#5AA855]"
          >
            <span>Explore Our Services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#F7F6F2]/20 bg-[#131815]/60 px-6 py-3.5 text-sm font-semibold text-[#F7F6F2] transition-colors hover:bg-[#19201C]"
          >
            <span>Let&apos;s Talk</span>
          </Link>
        </div>
      </div>

      {/* Animated Crowd & 360-Degree Communication Stage */}
      <div ref={stageRef} className="flc-stage">
        <div className="crowd" aria-hidden="true" />
        <canvas className="fx" aria-hidden="true" />

        {/* Central FLC Signal Ecosystem Marker */}
        <div className="beacon" aria-hidden="true">
          <div className="btile">
            <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none">
              <circle
                cx="16"
                cy="16"
                r="11.5"
                stroke="rgba(90, 168, 85, 0.35)"
                strokeWidth="1.25"
              />
              <circle
                cx="16"
                cy="16"
                r="7.2"
                stroke="rgba(247, 246, 242, 0.55)"
                strokeWidth="1.25"
                strokeDasharray="3 2.5"
              />
              <circle cx="16" cy="16" r="3.2" fill="#5AA855" />
            </svg>
          </div>
        </div>

        {/* Live 360-Degree Channel Broadcast Pill */}
        <div className="compose" aria-hidden="true">
          <div className="cen">
            <div className="cbox">
              <span className="lab" />
              <span className="txt" />
              <i className="caret" />
            </div>
          </div>
        </div>

        {/* Edge & Horizon Gradient Vignettes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#0B0E0C] to-transparent sm:w-24 lg:w-36"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#0B0E0C] to-transparent sm:w-24 lg:w-36"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#0B0E0C] via-[#0B0E0C]/75 to-transparent"
        />
      </div>

      {/* Grounded Audience Partner Strip */}
      <div className="relative z-20 border-t border-[#F7F6F2]/10 bg-[#0B0E0C]/90">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2.5 px-4 py-4 text-center sm:px-6 lg:flex-row lg:px-8 lg:text-left">
          <p className="text-xs font-medium text-[#A2ABA5]">
            Integrated 360-degree communication partner for:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#F7F6F2]/85">
            <span>Pharmaceutical Brands</span>
            <span aria-hidden="true" className="text-[#5AA855]">·</span>
            <span>Hospitals &amp; Healthcare Institutions</span>
            <span aria-hidden="true" className="text-[#5AA855]">·</span>
            <span>Corporate Organisations</span>
            <span aria-hidden="true" className="text-[#5AA855]">·</span>
            <span>Clinicians &amp; Medical Teams</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ColdEmailCrowdHero;
