"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  Home,
  User,
  Briefcase,
  Code2,
  Award,
  FolderKanban,
  Mail,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import "./symbiote-nav.css";

type NavKey =
  | "home"
  | "about"
  | "whatIDo"
  | "skills"
  | "whyChooseMe"
  | "projects"
  | "contact";

// Visual order in mobile dock: 3 items left, Home in the middle, 3 items right
const ITEMS: {
  id: string;
  key: NavKey;
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  isCenter?: boolean;
}[] = [
  { id: "about", key: "about", Icon: User },
  { id: "what-i-do", key: "whatIDo", Icon: Briefcase },
  { id: "skills", key: "skills", Icon: Code2 },
  { id: "home", key: "home", Icon: Home, isCenter: true },
  { id: "why-choose-me", key: "whyChooseMe", Icon: Award },
  { id: "projects", key: "projects", Icon: FolderKanban },
  { id: "contact", key: "contact", Icon: Mail },
];

// Document vertical order for accurate scroll spy
const PAGE_ORDER = [
  "home",
  "about",
  "what-i-do",
  "skills",
  "why-choose-me",
  "projects",
  "contact",
];

const HOME_INDEX = ITEMS.findIndex((item) => item.id === "home");

const H = 68; // bar height, same as the CSS
const ARMS = 5; // tentacles
const DOTS = 16; // circles per tentacle or strand
const STRANDS = 3; // threads stretched while travelling
const DROPS = 6;

type Spring = { x: number; v: number };
const step = (s: Spring, to: number, k: number, d: number, dt: number) => {
  s.v += ((to - s.x) * k - s.v * d) * dt;
  s.x += s.v * dt;
};

export default function SymbioteNav() {
  const { t } = useLanguage();
  const [active, setActive] = useState(HOME_INDEX);
  const filterId = `goo-${useId().replace(/:/g, "")}`;

  const nav = useRef<HTMLElement>(null);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const dots = useRef<(SVGCircleElement | null)[]>([]);
  const body = useRef<SVGEllipseElement>(null);
  const target = useRef(active);
  const hover = useRef<number | null>(null);

  useEffect(() => {
    target.current = active;
  }, [active]);

  // Scroll spy to sync active dock item with current section in page order
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;

      for (let i = PAGE_ORDER.length - 1; i >= 0; i--) {
        const el = document.getElementById(PAGE_ORDER[i]);
        if (el && el.offsetTop <= scrollPosition) {
          const visualIndex = ITEMS.findIndex(
            (item) => item.id === PAGE_ORDER[i]
          );
          if (visualIndex !== -1) {
            setActive(visualIndex);
          }
          return;
        }
      }
      setActive(HOME_INDEX);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    index: number
  ) => {
    e.preventDefault();
    hover.current = null;
    setActive(index);

    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      const navOffset = 76;
      const top = el.getBoundingClientRect().top + window.scrollY - navOffset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const el = nav.current!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const center = (i: number) => (el.clientWidth / ITEMS.length) * (i + 0.5);
    const head: Spring = { x: center(target.current), v: 0 };
    const tail: Spring = { ...head };
    const reach: Spring = { x: 0, v: 0 };
    const drops = Array.from({ length: DROPS }, () => ({ x: 0, y: 0, r: 0 }));
    let aim = head.x,
      last = target.current,
      prev = performance.now(),
      frame = 0;

    const put = (n: number, x: number, y: number, r: number) => {
      const c = dots.current[n];
      c?.setAttribute("cx", `${x}`);
      c?.setAttribute("cy", `${y}`);
      c?.setAttribute("r", `${Math.max(0, r)}`);
    };

    const tick = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.032);
      prev = now;
      const t = now / 1000;
      const goal = center(target.current);

      if (last !== target.current) {
        // leave a few droplets behind
        drops.forEach((d) => {
          d.x = head.x + (Math.random() - 0.5) * 50;
          d.y = H / 2 + (Math.random() - 0.5) * 36;
          d.r = 4 + Math.random() * 4;
        });
        last = target.current;
      }

      step(head, goal, 170, 21, dt);
      step(tail, goal, 60, 14, dt);
      if (calm) {
        head.x = tail.x = goal;
        head.v = tail.v = 0;
      }

      const h = hover.current;
      const reaching = !calm && h !== null && h !== target.current;
      if (reaching) aim = center(h);
      step(reach, reaching ? 1 : 0, 120, 16, dt);

      const stretch = Math.min(Math.abs(head.x - tail.x) / 160, 1);
      const isCenterTarget = target.current === HOME_INDEX;
      const baseRx = isCenterTarget ? 33 : 29;
      const baseRy = isCenterTarget ? 31 : 27;

      body.current?.setAttribute("cx", `${head.x}`);
      body.current?.setAttribute(
        "rx",
        `${baseRx - stretch * 9 + Math.sin(t * 3)}`
      );
      body.current?.setAttribute(
        "ry",
        `${baseRy - stretch * 12 + Math.cos(t * 2.4)}`
      );

      let n = 0;
      const dir = Math.sign(aim - head.x) || 1;
      for (let a = 0; a < ARMS; a++) {
        const spread = a - (ARMS - 1) / 2;
        const len = (aim - head.x) * reach.x * (1 - Math.abs(spread) * 0.12);
        const idle =
          dir * (30 + Math.sin(t * 4 + a * 2) * 5) * (calm ? 0 : 1 - reach.x);
        for (let j = 0; j < DOTS; j++) {
          const p = j / (DOTS - 1);
          const wave = Math.sin(p * 7 - t * 7 + a * 1.7) * 4 * p;
          put(
            n++,
            head.x + (len + idle) * p,
            H / 2 + spread * 13 * Math.sin(p * Math.PI * 0.75) + wave,
            6.5 - p * 3
          );
        }
      }
      for (let s = 0; s < STRANDS; s++) {
        for (let j = 0; j < DOTS; j++) {
          const p = j / (DOTS - 1);
          const bow = Math.sin(p * Math.PI);
          put(
            n++,
            tail.x + (head.x - tail.x) * p,
            H / 2 +
              (s - 1) * 18 * bow * stretch +
              Math.sin(p * 9 + t * 10 + s) * 3,
            stretch < 0.04 ? 0 : 4 + (1 - bow) * 9 * stretch
          );
        }
      }
      drops.forEach((d) => {
        d.r *= Math.exp(-3 * dt);
        d.x += (head.x - d.x) * 2 * dt;
        put(n++, d.x, d.y, calm || d.r < 2 ? 0 : d.r);
      });

      // turn an icon and label white while the liquid is behind it
      links.current.forEach((a, i) =>
        a?.toggleAttribute("data-covered", Math.abs(center(i) - head.x) < 30)
      );

      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const count = ARMS * DOTS + STRANDS * DOTS + DROPS;

  return (
    <div className="md:hidden symbiote-dock fixed inset-x-0 bottom-0 z-50 flex justify-center px-3 print:hidden">
      <nav
        ref={nav}
        aria-label="Main"
        className="symbiote-bar relative flex w-full max-w-lg rounded-full"
      >
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          <defs>
            <filter
              id={filterId}
              filterUnits="userSpaceOnUse"
              x="-50"
              y="-40"
              width="620"
              height="150"
              colorInterpolationFilters="sRGB"
            >
              <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" />
              <feColorMatrix
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
                result="goo"
              />
              {/* wet gloss highlight */}
              <feGaussianBlur in="goo" stdDeviation="3" result="bump" />
              <feSpecularLighting
                in="bump"
                surfaceScale="6"
                specularConstant="1.1"
                specularExponent="28"
                lightingColor="#ffffff"
                result="light"
              >
                <feDistantLight azimuth="250" elevation="45" />
              </feSpecularLighting>
              <feComposite in="light" in2="goo" operator="in" result="shine" />
              <feDropShadow
                in="goo"
                dx="0"
                dy="3"
                stdDeviation="1.5"
                floodColor="#000000"
                floodOpacity="0.25"
                result="depth"
              />
              <feMerge>
                <feMergeNode in="depth" />
                <feMergeNode in="shine" />
              </feMerge>
            </filter>
          </defs>
          <g filter={`url(#${filterId})`} fill="var(--primary)">
            <ellipse ref={body} cy={H / 2} />
            {Array.from({ length: count }, (_, i) => (
              <circle
                key={i}
                ref={(c) => {
                  dots.current[i] = c;
                }}
              />
            ))}
          </g>
        </svg>

        {ITEMS.map(({ id, key, Icon, isCenter }, i) => {
          const label = t.nav[key];
          return (
            <a
              key={id}
              href={`#${id}`}
              ref={(a) => {
                links.current[i] = a;
              }}
              title={label}
              aria-current={i === active ? "page" : undefined}
              className={`symbiote-link relative z-10 flex flex-1 min-w-0 flex-col items-center justify-center gap-0.5 rounded-full px-0.5 ${
                isCenter
                  ? "text-[10.5px] sm:text-[11.5px] font-semibold"
                  : "text-[9px] sm:text-[10px] font-medium"
              }`}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") hover.current = i;
              }}
              onPointerDown={() => {
                hover.current = i;
              }}
              onPointerLeave={() => {
                hover.current = null;
              }}
              onPointerCancel={() => {
                hover.current = null;
              }}
              onClick={(e) => handleNavClick(e, id, i)}
            >
              <Icon
                size={isCenter ? 23 : 17}
                strokeWidth={isCenter ? 2 : 1.75}
              />
              <span className="max-w-full truncate leading-none">{label}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
