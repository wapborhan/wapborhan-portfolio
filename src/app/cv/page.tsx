"use client";

import Link from "next/link";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import ColorPreferenceSwitcher from "@/components/ColorPreferenceSwitcher";
import {
  FaArrowLeft,
  FaDownload,
  FaEnvelope,
  FaGlobe,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaPrint,
  FaWhatsapp,
} from "react-icons/fa";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import {
  SiExpress,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

export default function CVPage() {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-background text-text py-6 px-4 md:px-0">
      {/* Top Action Bar (hidden on print) */}
      <div className="w-full md:max-w-5xl mx-auto border-x border-t border-border px-5 py-3 flex items-center justify-between print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-secondary hover:text-primary transition-colors duration-200"
        >
          <FaArrowLeft size={13} />
          <span>Back to Portfolio</span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={handlePrint}
            className="cursor-pointer inline-flex items-center gap-2 text-xs md:text-sm font-medium px-3.5 py-1.5 rounded-full border border-border bg-muted hover:bg-surface hover:border-primary/40 hover:text-primary transition-all duration-200 active:scale-95 shadow-xs"
          >
            <FaPrint size={13} />
            <span>Print / Save PDF</span>
          </button>
          <ColorPreferenceSwitcher />
          <ThemeSwitcher />
        </div>
      </div>

      {/* Main CV Container */}
      <main className="w-full md:max-w-5xl mx-auto border-x border-b border-border bg-background">
        {/* Header Block */}
        <div className="border-y border-border my-6 md:my-10 px-4 md:px-10">
          <div className="border-x border-border -mt-6 -mb-6 md:-mt-10 md:-mb-10 py-8 md:py-12 px-6 md:px-10 bg-surface/40">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground ">
                  Borhan Uddin
                </h1>
                <p className="text-primary font-medium text-lg mt-1 tracking-tight">
                  Front-End Developer &bull; Next.js & React Specialist
                </p>
                <p className="text-secondary text-sm mt-3 max-w-2xl leading-relaxed">
                  Passionate Front-End & Full Stack Developer with hands-on
                  experience building modern, accessible, and high-performance
                  web applications. Specialized in component architecture,
                  responsive systems, AI tool integrations, and scalable user
                  interfaces.
                </p>
              </div>

              {/* Contact Meta */}
              <div className="flex flex-col gap-2 text-xs md:text-sm text-secondary shrink-0 pt-1">
                <a
                  href="mailto:borhaninfos@gmail.com"
                  className="inline-flex items-center gap-2.5 hover:text-primary transition-colors"
                >
                  <FaEnvelope className="text-primary" size={13} />
                  <span>borhaninfos@gmail.com</span>
                </a>
                <a
                  href="https://wa.me/+8801620557840"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-primary transition-colors"
                >
                  <FaWhatsapp className="text-primary" size={14} />
                  <span>+880 1620-557840</span>
                </a>
                <a
                  href="https://www.wapborhan.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-primary transition-colors"
                >
                  <FaGlobe className="text-primary" size={13} />
                  <span>wapborhan.com</span>
                </a>
                <span className="inline-flex items-center gap-2.5 text-secondary">
                  <FaMapMarkerAlt className="text-primary" size={13} />
                  <span>Kushtia, Bangladesh</span>
                </span>
                <div className="flex items-center gap-3 pt-2 text-secondary">
                  <a
                    href="https://github.com/wapborhan"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="GitHub"
                    className="hover:text-primary transition-colors"
                  >
                    <FaGithub size={16} />
                  </a>
                  <a
                    href="https://linkedin.com/in/wapborhan"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="LinkedIn"
                    className="hover:text-primary transition-colors"
                  >
                    <FaLinkedin size={16} />
                  </a>
                  <a
                    href="https://twitter.com/wapborhan"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Twitter"
                    className="hover:text-primary transition-colors"
                  >
                    <FaXTwitter size={15} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section: Technical Skills */}
        <div className="border-y border-border my-6 md:my-10 px-4 md:px-10">
          <div className="border-x border-border -mt-6 -mb-6 md:-mt-10 md:-mb-10 py-6 md:py-8 px-6 md:px-10">
            <h2 className="text-xs uppercase tracking-widest text-primary font-semibold mb-4">
              Technical Proficiencies
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-1.5">
                <p className="font-medium text-foreground">
                  Frontend Development
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "React.js",
                    "Next.js",
                    "TypeScript",
                    "JavaScript (ES6+)",
                    "HTML5",
                    "CSS3",
                    "Tailwind CSS",
                    "Shadcn UI",
                    "Bootstrap",
                  ].map((s) => (
                    <span
                      key={s}
                      className="text-xs px-2.5 py-0.5 rounded-md bg-muted text-secondary border border-border"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="font-medium text-foreground">Backend & APIs</p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Node.js",
                    "Express.js",
                    "RESTful APIs",
                    "GraphQL",
                    "Apollo Client",
                  ].map((s) => (
                    <span
                      key={s}
                      className="text-xs px-2.5 py-0.5 rounded-md bg-muted text-secondary border border-border"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="font-medium text-foreground">Databases & Cloud</p>
                <div className="flex flex-wrap gap-1.5">
                  {["MongoDB", "MongoDB Atlas", "MySQL", "Firebase"].map(
                    (s) => (
                      <span
                        key={s}
                        className="text-xs px-2.5 py-0.5 rounded-md bg-muted text-secondary border border-border"
                      >
                        {s}
                      </span>
                    ),
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="font-medium text-foreground">Tools & CMS</p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Git & GitHub",
                    "Postman",
                    "Figma",
                    "VS Code",
                    "WordPress",
                    "WooCommerce",
                    "Vercel",
                  ].map((s) => (
                    <span
                      key={s}
                      className="text-xs px-2.5 py-0.5 rounded-md bg-muted text-secondary border border-border"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section: Work Experience */}
        <div className="border-y border-border my-6 md:my-10 px-4 md:px-10">
          <div className="border-x border-border -mt-6 -mb-6 md:-mt-10 md:-mb-10 py-6 md:py-8 px-6 md:px-10">
            <h2 className="text-xs uppercase tracking-widest text-primary font-semibold mb-5">
              Work Experience
            </h2>

            <div className="space-y-6">
              <div className="relative pl-4 border-l-2 border-primary/40">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="text-base font-semibold text-foreground">
                    Frontend Developer
                  </h3>
                  <span className="text-xs font-mono text-secondary">
                    Crafely &bull; Present
                  </span>
                </div>
                <p className="text-xs text-primary font-medium mt-0.5">
                  React.js &bull; Next.js &bull; Tailwind CSS &bull; AI
                  Workflows
                </p>
                <ul className="mt-3 space-y-2 text-xs md:text-sm text-secondary list-disc pl-4 leading-relaxed">
                  <li>
                    Architected and developed a full-featured WooCommerce-based
                    Multivendor POS system with a streamlined, responsive user
                    interface.
                  </li>
                  <li>
                    Built an intelligent AI Form Builder automating dynamic form
                    generation, reducing manual setup time for clients.
                  </li>
                  <li>
                    Contributed core UI and generation pipelines to an
                    AI-powered Presentation Maker for automated slide decks.
                  </li>
                  <li>
                    Engineered reusable AI prompt utilities and UI toolkits
                    improving internal team productivity and developer
                    workflows.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Section: Featured Projects */}
        <div className="border-y border-border my-6 md:my-10 px-4 md:px-10">
          <div className="border-x border-border -mt-6 -mb-6 md:-mt-10 md:-mb-10 py-6 md:py-8 px-6 md:px-10">
            <h2 className="text-xs uppercase tracking-widest text-primary font-semibold mb-5">
              Featured Projects
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Project 1 */}
              <div className="p-4 rounded-sm border border-border bg-surface/30 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-foreground text-sm">
                    SR Jobs Portal
                  </h3>
                  <a
                    href="https://sr-jobsbd.web.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:underline"
                  >
                    Live Demo &rarr;
                  </a>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  Full-stack job portal connecting employers with candidates.
                  Features job search, application tracking, responsive employer
                  dashboards, and secure auth.
                </p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {["MongoDB", "Express", "React", "NodeJS"].map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2 py-0.5 rounded bg-muted text-secondary border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project 2 */}
              <div className="p-4 rounded-sm border border-border bg-surface/30 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-foreground text-sm">
                    SR Hostel Management
                  </h3>
                  <a
                    href="https://sr-hostel.web.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:underline"
                  >
                    Live Demo &rarr;
                  </a>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  Accommodation portal for university students offering room
                  bookings, meal plans, reviews, and resident account
                  management.
                </p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {["MongoDB", "Express", "React", "NodeJS"].map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2 py-0.5 rounded bg-muted text-secondary border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project 3 */}
              <div className="p-4 rounded-sm border border-border bg-surface/30 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-foreground text-sm">
                    Find Devs Directory
                  </h3>
                  <a
                    href="https://devfinds.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:underline"
                  >
                    Live Demo &rarr;
                  </a>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  Developer discovery and networking platform allowing engineers
                  to showcase skills, portfolios, and connect for collaboration.
                </p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {["Next.js", "TypeScript", "Tailwind CSS"].map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2 py-0.5 rounded bg-muted text-secondary border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project 4 */}
              <div className="p-4 rounded-sm border border-border bg-surface/30 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-foreground text-sm">
                    Quranic Jibon
                  </h3>
                  <a
                    href="https://quranicjibon.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:underline"
                  >
                    Live Demo &rarr;
                  </a>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  Clean lifestyle & guidance web app offering categorized daily
                  teachings, clean typography, bookmarking, and responsive
                  reading view.
                </p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {["React", "Tailwind CSS", "Vercel"].map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2 py-0.5 rounded bg-muted text-secondary border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section: Core Strengths & Methodology */}
        <div className="border-y border-border my-6 md:my-10 px-4 md:px-10">
          <div className="border-x border-border -mt-6 -mb-6 md:-mt-10 md:-mb-10 py-6 md:py-8 px-6 md:px-10">
            <h2 className="text-xs uppercase tracking-widest text-primary font-semibold mb-4">
              Strengths & Approach
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs md:text-sm text-secondary">
              <div className="p-3 border border-border rounded-sm bg-surface/20">
                <p className="font-semibold text-foreground mb-1">
                  Component Architecture
                </p>
                <p>
                  Building modular, maintainable, and reusable UI systems with
                  clean separation of concerns.
                </p>
              </div>
              <div className="p-3 border border-border rounded-sm bg-surface/20">
                <p className="font-semibold text-foreground mb-1">
                  Performance & SEO
                </p>
                <p>
                  Optimizing bundle sizes, Core Web Vitals, SSR caching, and
                  search metadata in Next.js.
                </p>
              </div>
              <div className="p-3 border border-border rounded-sm bg-surface/20">
                <p className="font-semibold text-foreground mb-1">
                  Responsive & Accessible
                </p>
                <p>
                  Ensuring fluid layouts, cross-browser consistency, and
                  dark/light mode elegance.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer info inside print */}
        <div className="py-6 px-6 md:px-10 text-center text-xs text-secondary border-t border-border">
          <p>
            &copy; {new Date().getFullYear()} Borhan Uddin &bull; Available for
            freelance & full-time opportunities.
          </p>
        </div>
      </main>

      {/* Print Specific CSS */}
      <style jsx global>{`
        @media print {
          body {
            background: #ffffff !important;
            color: #18181b !important;
          }
          nav,
          button,
          .print\\:hidden {
            display: none !important;
          }
          main {
            border: none !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          .border-border {
            border-color: #e4e4e7 !important;
          }
        }
      `}</style>
    </div>
  );
}
