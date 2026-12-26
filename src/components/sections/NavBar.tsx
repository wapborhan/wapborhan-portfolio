"use client";

import { useEffect, useId, useRef, useState } from "react";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import {
  Home,
  User,
  Briefcase,
  Code2,
  Award,
  FolderKanban,
  Mail,
} from "lucide-react";

type NavKey =
  | "home"
  | "about"
  | "whatIDo"
  | "skills"
  | "whyChooseMe"
  | "projects"
  | "contact";

interface NavItem {
  id: string;
  key: NavKey;
  icon: React.ComponentType<{
    size?: number;
    strokeWidth?: number;
    className?: string;
  }>;
}

const navItems: NavItem[] = [
  { id: "home", key: "home", icon: Home },
  { id: "about", key: "about", icon: User },
  { id: "what-i-do", key: "whatIDo", icon: Briefcase },
  { id: "skills", key: "skills", icon: Code2 },
  { id: "why-choose-me", key: "whyChooseMe", icon: Award },
  { id: "projects", key: "projects", icon: FolderKanban },
  { id: "contact", key: "contact", icon: Mail },
];

const H = 40;
const ARMS = 5;
const DOTS = 14;
const STRANDS = 3;
const DROPS = 6;

type Spring = { x: number; v: number };
const step = (s: Spring, to: number, k: number, d: number, dt: number) => {
  s.v += ((to - s.x) * k - s.v * d) * dt;
  s.x += s.v * dt;
};

function NavBar() {
  const { t, language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const filterId = `nav-goo-${useId().replace(/:/g, "")}`;

  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const dots = useRef<(SVGCircleElement | null)[]>([]);
  const body = useRef<SVGEllipseElement>(null);
  const target = useRef(activeIndex);
  const hover = useRef<number | null>(null);

  useEffect(() => {
    target.current = activeIndex;
  }, [activeIndex]);

  // Track active section while scrolling
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;

      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveIndex(i);
          return;
        }
      }
      setActiveIndex(0);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Symbiote liquid spring physics for desktop text tabs
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const center = (i: number) => {
      const a = links.current[i];
      if (a) return a.offsetLeft + a.offsetWidth / 2;
      return i * 70 + 30;
    };
    const halfWidth = (i: number) => {
      const a = links.current[i];
      if (a) return a.offsetWidth / 2 + 4;
      return 32;
    };

    const head: Spring = { x: center(target.current), v: 0 };
    const tail: Spring = { ...head };
    const rxSpring: Spring = { x: halfWidth(target.current), v: 0 };
    const reach: Spring = { x: 0, v: 0 };
    const drops = Array.from({ length: DROPS }, () => ({ x: 0, y: 0, r: 0 }));
    let aim = head.x;
    let last = target.current;
    let prev = performance.now();
    let frame = 0;

    const put = (n: number, x: number, y: number, r: number) => {
      const c = dots.current[n];
      c?.setAttribute("cx", `${x}`);
      c?.setAttribute("cy", `${y}`);
      c?.setAttribute("r", `${Math.max(0, r)}`);
    };

    const tick = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.032);
      prev = now;
      const time = now / 1000;
      const goal = center(target.current);
      const goalRx = halfWidth(target.current);

      if (last !== target.current) {
        drops.forEach((d) => {
          d.x = head.x + (Math.random() - 0.5) * 45;
          d.y = H / 2 + (Math.random() - 0.5) * 18;
          d.r = 3 + Math.random() * 3.5;
        });
        last = target.current;
      }

      step(head, goal, 170, 21, dt);
      step(tail, goal, 60, 14, dt);
      step(rxSpring, goalRx, 150, 20, dt);
      if (calm) {
        head.x = tail.x = goal;
        head.v = tail.v = 0;
        rxSpring.x = goalRx;
        rxSpring.v = 0;
      }

      const h = hover.current;
      const reaching = !calm && h !== null && h !== target.current;
      if (reaching) aim = center(h);
      step(reach, reaching ? 1 : 0, 120, 16, dt);

      const stretch = Math.min(Math.abs(head.x - tail.x) / 160, 1);
      body.current?.setAttribute("cx", `${head.x}`);
      body.current?.setAttribute(
        "rx",
        `${Math.max(18, rxSpring.x - stretch * 6 + Math.sin(time * 3) * 0.6)}`,
      );
      body.current?.setAttribute(
        "ry",
        `${17 - stretch * 6 + Math.cos(time * 2.4) * 0.6}`,
      );

      let n = 0;
      const dir = Math.sign(aim - head.x) || 1;
      for (let a = 0; a < ARMS; a++) {
        const spread = a - (ARMS - 1) / 2;
        const len = (aim - head.x) * reach.x * (1 - Math.abs(spread) * 0.12);
        const idle =
          dir *
          (22 + Math.sin(time * 4 + a * 2) * 4) *
          (calm ? 0 : 1 - reach.x);
        for (let j = 0; j < DOTS; j++) {
          const p = j / (DOTS - 1);
          const wave = Math.sin(p * 7 - time * 7 + a * 1.7) * 3 * p;
          put(
            n++,
            head.x + (len + idle) * p,
            H / 2 + spread * 8 * Math.sin(p * Math.PI * 0.75) + wave,
            4.5 - p * 2.2,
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
              (s - 1) * 11 * bow * stretch +
              Math.sin(p * 9 + time * 10 + s) * 2,
            stretch < 0.04 ? 0 : 3 + (1 - bow) * 5.5 * stretch,
          );
        }
      }

      drops.forEach((d) => {
        d.r *= Math.exp(-3 * dt);
        d.x += (head.x - d.x) * 2 * dt;
        put(n++, d.x, d.y, calm || d.r < 1.5 ? 0 : d.r);
      });

      links.current.forEach((a, i) => {
        const threshold = halfWidth(i) * 0.85;
        a?.toggleAttribute(
          "data-covered",
          Math.abs(center(i) - head.x) < threshold,
        );
      });

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [language]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    index: number,
  ) => {
    e.preventDefault();
    hover.current = null;
    setActiveIndex(index);

    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const targetEl = document.getElementById(id);
    if (targetEl) {
      const navOffset = 76;
      const top =
        targetEl.getBoundingClientRect().top + window.scrollY - navOffset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const count = ARMS * DOTS + STRANDS * DOTS + DROPS;

  return (
    <>
      {/* Desktop / Tablet Top NavBar with Text Tabs (Hidden on mobile) */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="hidden md:block w-full border-y fixed z-20 transition-all duration-300 bg-surface/80 backdrop-blur-md top-4 border-border print:hidden"
      >
        <div className="w-full md:max-w-6xl mx-auto border-x border-border flex justify-between items-center py-1.5 px-6 lg:px-12">
          <div className="relative flex gap-1 lg:gap-2 items-center h-[40px]">
            {/* Symbiote Liquid SVG Layer */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            >
              <defs>
                <filter
                  id={filterId}
                  filterUnits="userSpaceOnUse"
                  x="-100"
                  y="-30"
                  width="1200"
                  height="110"
                  colorInterpolationFilters="sRGB"
                >
                  <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
                  <feColorMatrix
                    values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
                    result="goo"
                  />
                  <feGaussianBlur in="goo" stdDeviation="2.5" result="bump" />
                  <feSpecularLighting
                    in="bump"
                    surfaceScale="5"
                    specularConstant="1.0"
                    specularExponent="28"
                    lightingColor="#ffffff"
                    result="light"
                  >
                    <feDistantLight azimuth="250" elevation="45" />
                  </feSpecularLighting>
                  <feComposite
                    in="light"
                    in2="goo"
                    operator="in"
                    result="shine"
                  />
                  <feDropShadow
                    in="goo"
                    dx="0"
                    dy="2"
                    stdDeviation="1.2"
                    floodColor="#000000"
                    floodOpacity="0.22"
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

            {navItems.map((item, i) => {
              const Icon = item.icon;
              const label = t.nav[item.key];
              const isActive = activeIndex === i;

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  ref={(a) => {
                    links.current[i] = a;
                  }}
                  onClick={(e) => handleNavClick(e, item.id, i)}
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
                  className={`relative z-10 inline-flex items-center gap-1.5 px-2.5 lg:px-3 py-1.5 text-xs lg:text-sm font-medium whitespace-nowrap rounded-full transition-colors duration-150 data-[covered]:text-white ${
                    isActive
                      ? "text-primary"
                      : "text-secondary hover:text-primary"
                  }`}
                >
                  <Icon size={15} strokeWidth={1.8} className="shrink-0" />
                  <span>{label}</span>
                </a>
              );
            })}
          </div>

          <div className="flex items-center justify-end gap-2 shrink-0">
            <LanguageSwitcher />
            <ThemeSwitcher />
          </div>
        </div>
      </motion.nav>

      {/* Mobile Floating Theme & Language Switcher (top-right on mobile) */}
      <div className="md:hidden fixed top-3 right-3 z-40 flex items-center gap-1 px-2 py-1 rounded-full border border-border bg-surface/85 backdrop-blur-md shadow-md print:hidden">
        <LanguageSwitcher />
        <ThemeSwitcher />
      </div>
    </>
  );
}

export default NavBar;
