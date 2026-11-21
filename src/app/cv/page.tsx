"use client";

import Link from "next/link";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import ColorPreferenceSwitcher from "@/components/ColorPreferenceSwitcher";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";
import {
  ArrowLeft,
  Mail,
  Globe,
  MapPin,
  Printer,
  ExternalLink,
  Briefcase,
  Code2,
  Layers,
  Workflow,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Zap,
} from "lucide-react";
import {
  WhatsAppIcon,
  GithubIcon,
  LinkedinIcon,
  TwitterIcon,
} from "@/components/icons/BrandIcons";

export default function CVPage() {
  const { t, language } = useLanguage();

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-background text-text py-6 px-4 md:px-0">
      {/* Top Action Bar (hidden on print) */}
      <div className="w-full md:max-w-5xl mx-auto border-x border-t border-border px-5 py-3 flex items-center justify-between print:hidden bg-background">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-secondary hover:text-primary transition-colors duration-200 group"
        >
          <ArrowLeft
            size={14}
            className="group-hover:-translate-x-1 transition-transform duration-200"
          />
          <span>{t.cv.backToPortfolio}</span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            onClick={handlePrint}
            className="cursor-pointer inline-flex items-center gap-1.5 text-xs md:text-sm font-medium px-3.5 py-1.5 rounded-full border border-border bg-muted hover:bg-surface hover:border-primary/40 hover:text-primary transition-all duration-200 active:scale-95 shadow-xs"
          >
            <Printer size={13} />
            <span>{t.cv.printSave}</span>
          </button>
          <LanguageSwitcher />
          <ColorPreferenceSwitcher />
          <ThemeSwitcher />
        </div>
      </div>

      {/* Main CV Container with clean divider flow */}
      <main className="w-full md:max-w-5xl mx-auto border-x border-b border-border bg-background divide-y divide-border">
        {/* Header Block */}
        <section className="p-6 md:p-10 bg-surface/30">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex-1">
              {/* Status Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-3.5">
                <span className="relative flex size-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full size-2 bg-primary"></span>
                </span>
                <span>{t.cv.badgeAvailable}</span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                {language === "bn" ? "বোরহান উদ্দিন" : "Borhan Uddin"}
              </h1>
              <p className="text-primary font-medium text-base md:text-lg mt-1 tracking-tight">
                {t.cv.title}
              </p>
              <p className="text-secondary text-xs md:text-sm mt-3.5 max-w-2xl leading-relaxed">
                {language === "bn"
                  ? "ফ্রন্ট-এন্ড ও ফুল স্ট্যাক ওয়েব অ্যাপ্লিকেশন তৈরিতে অভিজ্ঞ ডেডিকেটেড ডেভেলপার। Next.js ও React-ভিত্তিক মডার্ন আর্কিটেকচার, রেসপনসিভ UI ডিজাইন, AI টুলস ইন্টিগ্রেশন এবং হাই-স্পিড পারফরম্যান্স অপ্টিমাইজেশনে বিশেষজ্ঞ।"
                  : "Passionate Front-End & Full Stack Developer with hands-on experience building clean, accessible, and high-performance web applications. Specialized in Next.js, React component architecture, responsive design systems, AI tool integrations, and search-optimized digital experiences."}
              </p>
            </div>

            {/* Contact Meta */}
            <div className="flex flex-col gap-2.5 text-xs md:text-sm text-secondary shrink-0 pt-1 border-t md:border-t-0 md:border-l border-border md:pl-8">
              <a
                href="mailto:borhaninfos@gmail.com"
                className="inline-flex items-center gap-2.5 hover:text-primary transition-colors"
              >
                <Mail className="text-primary" size={14} />
                <span>borhaninfos@gmail.com</span>
              </a>
              <a
                href="https://wa.me/+8801620557840"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-primary transition-colors"
              >
                <WhatsAppIcon className="text-[#25D366]" size={15} />
                <span>+880 1620-557840</span>
              </a>
              <a
                href="https://www.wapborhan.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-primary transition-colors"
              >
                <Globe className="text-primary" size={14} />
                <span>wapborhan.com</span>
              </a>
              <span className="inline-flex items-center gap-2.5 text-secondary">
                <MapPin className="text-primary" size={14} />
                <span>Kushtia, Bangladesh</span>
              </span>

              <div className="flex items-center gap-3 pt-2 text-secondary">
                <a
                  href="https://github.com/wapborhan"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub"
                  className="hover:text-primary transition-colors p-1"
                >
                  <GithubIcon size={16} />
                </a>
                <a
                  href="https://linkedin.com/in/wapborhan"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LinkedIn"
                  className="hover:text-primary transition-colors p-1"
                >
                  <LinkedinIcon size={16} />
                </a>
                <a
                  href="https://twitter.com/wapborhan"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Twitter"
                  className="hover:text-primary transition-colors p-1"
                >
                  <TwitterIcon size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Technical Skills */}
        <section className="p-6 md:p-8">
          <div className="flex items-center gap-2 mb-5">
            <span className="w-1.5 h-4 bg-primary rounded-full" />
            <h2 className="text-xs uppercase tracking-widest text-primary font-semibold flex items-center gap-2">
              <Code2 size={14} />
              <span>{t.cv.skillsHeading}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            {/* Frontend */}
            <div className="p-4 rounded-sm border border-border bg-surface/20 space-y-2">
              <p className="font-semibold text-foreground text-xs uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span>{t.cv.frontend}</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "React.js",
                  "Next.js (App Router)",
                  "TypeScript",
                  "JavaScript (ES6+)",
                  "Tailwind CSS",
                  "Framer Motion",
                  "HTML5 / CSS3",
                  "Shadcn UI",
                  "Responsive Design",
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

            {/* Backend & APIs */}
            <div className="p-4 rounded-sm border border-border bg-surface/20 space-y-2">
              <p className="font-semibold text-foreground text-xs uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span>{t.cv.backend}</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Node.js",
                  "Express.js",
                  "RESTful APIs",
                  "GraphQL",
                  "Apollo Client",
                  "Server-Side Rendering (SSR)",
                  "API Integration",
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

            {/* Databases & Cloud */}
            <div className="p-4 rounded-sm border border-border bg-surface/20 space-y-2">
              <p className="font-semibold text-foreground text-xs uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span>{t.cv.databases}</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "MongoDB",
                  "MongoDB Atlas",
                  "MySQL",
                  "Firebase Auth & Firestore",
                  "Vercel Deployment",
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

            {/* Tools & Ecosystem */}
            <div className="p-4 rounded-sm border border-border bg-surface/20 space-y-2">
              <p className="font-semibold text-foreground text-xs uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span>{t.cv.tools}</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Git & GitHub",
                  "Postman",
                  "Figma to Code",
                  "VS Code",
                  "WordPress & WooCommerce",
                  "SEO & Core Web Vitals",
                  "AI Prompt Utilities",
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
        </section>

        {/* Section: Work Experience */}
        <section className="p-6 md:p-8">
          <div className="flex items-center gap-2 mb-5">
            <span className="w-1.5 h-4 bg-primary rounded-full" />
            <h2 className="text-xs uppercase tracking-widest text-primary font-semibold flex items-center gap-2">
              <Briefcase size={14} />
              <span>{t.cv.experienceHeading}</span>
            </h2>
          </div>

          <div className="space-y-6">
            <div className="relative pl-4 border-l-2 border-primary/50">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5">
                <h3 className="text-base font-semibold text-foreground">
                  {t.cv.crafelyRole}
                </h3>
                <span className="text-xs font-mono text-secondary px-2.5 py-0.5 rounded bg-muted border border-border inline-block self-start sm:self-auto">
                  {t.cv.crafelyCompany}
                </span>
              </div>
              <p className="text-xs text-primary font-medium mt-1">
                {t.cv.crafelyTech}
              </p>
              <ul className="mt-3.5 space-y-2 text-xs md:text-sm text-secondary list-disc pl-4 leading-relaxed">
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
        </section>

        {/* Section: Featured Projects */}
        <section className="p-6 md:p-8">
          <div className="flex items-center gap-2 mb-5">
            <span className="w-1.5 h-4 bg-primary rounded-full" />
            <h2 className="text-xs uppercase tracking-widest text-primary font-semibold flex items-center gap-2">
              <Layers size={14} />
              <span>{t.cv.projectsHeading}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Project 1 */}
            <div className="p-4 rounded-sm border border-border bg-surface/30 space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <h3 className="font-semibold text-foreground text-sm">
                    SR Jobs Portal
                  </h3>
                  <a
                    href="https://sr-jobsbd.web.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-primary hover:underline shrink-0"
                  >
                    <span>{t.cv.liveDemo}</span>
                    <ExternalLink size={11} />
                  </a>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  Full-stack job portal connecting employers with candidates.
                  Features search filters, application tracking, employer
                  dashboards, and secure authentication.
                </p>
              </div>
              <div className="flex flex-wrap gap-1 pt-2.5 border-t border-border/50">
                {["MongoDB", "Express", "React", "NodeJS"].map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] px-2 py-0.5 rounded bg-muted text-secondary border border-border"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Project 2 */}
            <div className="p-4 rounded-sm border border-border bg-surface/30 space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <h3 className="font-semibold text-foreground text-sm">
                    SR Hostel Management
                  </h3>
                  <a
                    href="https://sr-hostel.web.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-primary hover:underline shrink-0"
                  >
                    <span>{t.cv.liveDemo}</span>
                    <ExternalLink size={11} />
                  </a>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  Accommodation portal for university students offering room
                  bookings, meal plans, reviews, and resident account
                  management.
                </p>
              </div>
              <div className="flex flex-wrap gap-1 pt-2.5 border-t border-border/50">
                {["MongoDB", "Express", "React", "NodeJS"].map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] px-2 py-0.5 rounded bg-muted text-secondary border border-border"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Project 3 */}
            <div className="p-4 rounded-sm border border-border bg-surface/30 space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <h3 className="font-semibold text-foreground text-sm">
                    Find Devs Directory
                  </h3>
                  <a
                    href="https://devfinds.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-primary hover:underline shrink-0"
                  >
                    <span>{t.cv.liveDemo}</span>
                    <ExternalLink size={11} />
                  </a>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  Developer discovery and networking platform allowing
                  engineers to showcase skills, portfolios, and connect for
                  collaboration.
                </p>
              </div>
              <div className="flex flex-wrap gap-1 pt-2.5 border-t border-border/50">
                {["Next.js", "TypeScript", "Tailwind CSS", "Vercel"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2 py-0.5 rounded bg-muted text-secondary border border-border"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Project 4 */}
            <div className="p-4 rounded-sm border border-border bg-surface/30 space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <h3 className="font-semibold text-foreground text-sm">
                    Quranic Jibon
                  </h3>
                  <a
                    href="https://quranicjibon.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-primary hover:underline shrink-0"
                  >
                    <span>{t.cv.liveDemo}</span>
                    <ExternalLink size={11} />
                  </a>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  Clean lifestyle & guidance web app offering categorized
                  daily teachings, clean typography, bookmarking, and
                  responsive reading view.
                </p>
              </div>
              <div className="flex flex-wrap gap-1 pt-2.5 border-t border-border/50">
                {["React", "Tailwind CSS", "Responsive UI", "Vercel"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2 py-0.5 rounded bg-muted text-secondary border border-border"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Section: Delivery Methodology (from What I Do) */}
        <section className="p-6 md:p-8">
          <div className="flex items-center gap-2 mb-5">
            <span className="w-1.5 h-4 bg-primary rounded-full" />
            <h2 className="text-xs uppercase tracking-widest text-primary font-semibold flex items-center gap-2">
              <Workflow size={14} />
              <span>{t.cv.workflowHeading}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-sm border border-border bg-surface/20 space-y-2">
              <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-muted text-primary inline-block">
                01
              </span>
              <h4 className="font-semibold text-foreground text-sm">
                {language === "bn"
                  ? "পরিকল্পনা ও ব্রিফিং"
                  : "Discovery & Planning"}
              </h4>
              <p className="text-xs text-secondary leading-relaxed">
                {language === "bn"
                  ? "প্রজেক্টের মূল উদ্দেশ্য, ক্লায়েন্টের চাহিদা ও ফ্রন্ট-এন্ড টেকনোলজি স্ট্যাক নির্বাচন।"
                  : "Aligning on goals, scope definition, technical requirements, and scalable architecture."}
              </p>
            </div>

            <div className="p-4 rounded-sm border border-border bg-surface/20 space-y-2">
              <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-muted text-primary inline-block">
                02
              </span>
              <h4 className="font-semibold text-foreground text-sm">
                {language === "bn"
                  ? "কম্পোনেন্ট ডিজাইন ও ডেভেলপমেন্ট"
                  : "Architecture & Development"}
              </h4>
              <p className="text-xs text-secondary leading-relaxed">
                {language === "bn"
                  ? "মডুলার কম্পোনেন্ট, রেসপনসিভ লেআউট এবং দ্রুতগতির ইন্টারেক্টিভ UI তৈরি।"
                  : "Building reusable components, fluid responsive layouts, and smooth interactive interfaces."}
              </p>
            </div>

            <div className="p-4 rounded-sm border border-border bg-surface/20 space-y-2">
              <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-muted text-primary inline-block">
                03
              </span>
              <h4 className="font-semibold text-foreground text-sm">
                {language === "bn"
                  ? "টেস্টিং, স্পিড ও লাইভ সাপোর্ট"
                  : "Testing, Launch & Support"}
              </h4>
              <p className="text-xs text-secondary leading-relaxed">
                {language === "bn"
                  ? "ক্রস-ব্রাউজার পরীক্ষা, কোর ওয়েব ভাইটালস অপ্টিমাইজেশন ও বাগ সমাধান।"
                  : "Cross-browser verification, Core Web Vitals optimization, and reliable post-launch assistance."}
              </p>
            </div>
          </div>
        </section>

        {/* Section: Core Strengths (from Why Choose Me) */}
        <section className="p-6 md:p-8">
          <div className="flex items-center gap-2 mb-5">
            <span className="w-1.5 h-4 bg-primary rounded-full" />
            <h2 className="text-xs uppercase tracking-widest text-primary font-semibold flex items-center gap-2">
              <ShieldCheck size={14} />
              <span>{t.cv.whyChooseHeading}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs text-secondary">
            <div className="p-3.5 border border-border rounded-sm bg-surface/20 space-y-1.5">
              <div className="flex items-center gap-1.5 text-foreground font-semibold">
                <Clock size={14} className="text-primary" />
                <span>
                  {language === "bn" ? "সময়মত ডেলিভারি" : "Always On Time"}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed">
                {language === "bn"
                  ? "প্রতিটি কাজ নির্ধারিত ডেডলাইনের মধ্যে নির্ভুলভাবে হস্তান্তর।"
                  : "Reliable execution with strict adherence to milestones and timelines."}
              </p>
            </div>

            <div className="p-3.5 border border-border rounded-sm bg-surface/20 space-y-1.5">
              <div className="flex items-center gap-1.5 text-foreground font-semibold">
                <Zap size={14} className="text-primary" />
                <span>
                  {language === "bn" ? "স্পিড ও এসইও" : "Speed & SEO"}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed">
                {language === "bn"
                  ? "Next.js SSR এবং অপ্টিমাইজড বান্ডেল যা সার্চ র‍্যাঙ্কিং বাড়ায়।"
                  : "Optimized Core Web Vitals, SSR caching, and fast asset loading."}
              </p>
            </div>

            <div className="p-3.5 border border-border rounded-sm bg-surface/20 space-y-1.5">
              <div className="flex items-center gap-1.5 text-foreground font-semibold">
                <CheckCircle2 size={14} className="text-primary" />
                <span>
                  {language === "bn" ? "ক্লিন কোড স্ট্যান্ডার্ড" : "Clean Code"}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed">
                {language === "bn"
                  ? "মডুলার কম্পোনেন্ট আর্কিটেকচার যা সহজে স্কেল ও রক্ষণাবেক্ষণযোগ্য।"
                  : "Maintainable TypeScript architecture with clear separation of concerns."}
              </p>
            </div>

            <div className="p-3.5 border border-border rounded-sm bg-surface/20 space-y-1.5">
              <div className="flex items-center gap-1.5 text-foreground font-semibold">
                <Sparkles size={14} className="text-primary" />
                <span>
                  {language === "bn" ? "২৪/৭ সার্বক্ষণিক সাপোর্ট" : "24/7 Support"}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed">
                {language === "bn"
                  ? "যেকোনো সমস্যা ও আপডেটের জন্য সার্বক্ষণিক যোগাযোগ ও সমাধান।"
                  : "Prompt communication, quick feedback cycles, and dedicated help."}
              </p>
            </div>
          </div>
        </section>

        {/* Footer info inside print */}
        <footer className="py-6 px-6 md:px-10 text-center text-xs text-secondary bg-surface/10">
          <p>
            &copy; {new Date().getFullYear()} {t.cv.copyright}
          </p>
        </footer>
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
          .bg-surface\\/40,
          .bg-surface\\/20,
          .bg-surface\\/30,
          .bg-surface\\/10,
          .bg-muted {
            background-color: transparent !important;
          }
          a {
            text-decoration: none !important;
            color: inherit !important;
          }
        }
      `}</style>
    </div>
  );
}
