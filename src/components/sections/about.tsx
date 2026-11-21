"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  TypeScriptIcon,
  ReactIcon,
  NextjsIcon,
  NodejsIcon,
  MongodbIcon,
  ExpressIcon,
  WordpressIcon,
} from "@/components/icons/BrandIcons";
import SectionHeader from "../block/SectionHeader";
import BlockSection from "../block/BlockSection";
import { useLanguage } from "@/context/LanguageContext";

const techIcons = [
  {
    title: "TypeScript",
    href: "https://www.typescriptlang.org/",
    icon: <TypeScriptIcon color="#3178c6" size={24} />,
  },
  {
    title: "React",
    href: "https://react.dev/",
    icon: <ReactIcon color="#81ecff" size={24} />,
  },
  {
    title: "Next.js",
    href: "https://nextjs.org/",
    icon: <NextjsIcon className="text-foreground" size={24} />,
  },
  {
    title: "Node.js",
    href: "https://nodejs.org/",
    icon: <NodejsIcon color="#41873f" size={24} />,
  },
  {
    title: "MongoDB",
    href: "https://mongodb.com/",
    icon: <MongodbIcon color="#1f6f1d" size={24} />,
  },
  {
    title: "Express.js",
    href: "https://expressjs.com/",
    icon: <ExpressIcon className="text-secondary" size={24} />,
  },
];

const About = () => {
  const { t } = useLanguage();

  return (
    <>
      <div id="about"></div>
      <SectionHeader title={t.about.sectionTitle} />
      <BlockSection>
        <div className="w-full px-5 py-2">
          {/* Top Intro & Bio */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="w-full space-y-3"
          >
            <h3 className="text-justify mb-4 text-base md:text-lg font-medium leading-relaxed">
              {t.about.tagline}
            </h3>
            <p className="mt-4 text-justify text-secondary leading-relaxed text-sm md:text-base">
              {t.about.p1}
            </p>
            <p className="mt-4 text-justify text-secondary leading-relaxed text-sm md:text-base">
              {t.about.p2}
            </p>

            <div className="my-8 flex flex-wrap gap-2 items-center text-sm md:text-base">
              <span>{t.about.workWith}</span>
              {techIcons.map((item, index) => (
                <motion.span
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + index * 0.05, duration: 0.3 }}
                >
                  <Link
                    title={item.title}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mx-1 inline-block hover:scale-110 transition-transform"
                  >
                    {item.icon}
                  </Link>
                </motion.span>
              ))}
              . <span>{t.about.alsoWorkedWith}</span>
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.45, duration: 0.3 }}
              >
                <a
                  title="WordPress"
                  href="https://wordpress.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mx-1 inline-block hover:scale-110 transition-transform"
                >
                  <WordpressIcon color="#21759b" size={24} />
                </a>
              </motion.span>
              .
            </div>
          </motion.div>

          {/* Experience / What I Do Details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
            className="prose prose-neutral dark:prose-invert max-w-none pt-4 border-t border-border/60"
          >
            <h2 className="text-xl md:text-2xl font-semibold my-3 text-foreground">
              {t.about.whatIDoHeading}
            </h2>
            <p className="my-2 text-secondary leading-relaxed text-sm md:text-base">
              {t.about.whatIDoP1}
            </p>
            <p className="my-2 font-medium text-foreground text-sm md:text-base">
              {t.about.crafelyHeading}
            </p>
            <ul className="list-disc pl-6 my-2 space-y-1 text-secondary text-sm md:text-base">
              {t.about.crafelyList.map((item, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * idx, duration: 0.3 }}
                  className="my-1"
                >
                  {item}
                </motion.li>
              ))}
            </ul>
            <p className="my-3 text-secondary leading-relaxed text-sm md:text-base">
              {t.about.processText}
            </p>

            <h2 className="text-xl md:text-2xl font-semibold my-3 text-foreground">
              {t.about.techStacksHeading}
            </h2>
            <p className="my-2 text-secondary text-sm md:text-base">
              {t.about.techStacksIntro}
            </p>
            <p className="my-2 text-secondary text-sm md:text-base leading-relaxed">
              <strong className="text-foreground">Frontend:</strong> JavaScript,
              TypeScript, React.js, Next.js, HTML5
              <br />
              <strong className="text-foreground">Styling:</strong> Tailwind
              CSS, Shadcn UI, Bootstrap
              <br />
              <strong className="text-foreground">
                Backend &amp; Integration:
              </strong>{" "}
              Node.js, Express.js, REST APIs
              <br />
              <strong className="text-foreground">Databases:</strong> MongoDB,
              MySQL, Firebase
              <br />
              <strong className="text-foreground">DevOps &amp; Tools:</strong>{" "}
              Git, GitHub, Postman, Figma, Vercel
            </p>
          </motion.div>
        </div>
      </BlockSection>
    </>
  );
};

export default About;
