"use client";

import { useEffect, useState } from "react";
import { iconsData } from "@/data/iconsData";
import Link from "next/link";
import SingleBlockSection from "../block/SingleBlockSection";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, FileUser, Zap } from "lucide-react";

type Props = {};
const PHONE_NUMBER = "8801620557840";

function formatTime(date: Date, timeZone?: string) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    ...(timeZone ? { timeZone } : {}),
  })
    .format(date)
    .toLowerCase();
}

function Info({}: Props) {
  const { t, language } = useLanguage();
  const [times, setTimes] = useState<{ my: string; yours: string } | null>(
    null,
  );

  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      setTimes({
        my: formatTime(now, "Asia/Dhaka"),
        yours: formatTime(now),
      });
    };

    updateTimes();
    const interval = setInterval(updateTimes, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="home">
      <SingleBlockSection>
        <div className="md:flex space-y-4 md:space-y-0 w-full pt-2 md:pt-[5.9rem]">
          {/* Avatar and Socials Box */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-auto border-y border-border lg:my-10 my-4 lg:px-10 px-4"
          >
            <div className="w-auto h-[calc(100%+5rem)] border-x border-border lg:-mt-10 -mt-4 lg:-mb-10 -mb-4 lg:py-10 py-4 md:w-80! md:-mr-10">
              <div className="w-full aspect-square overflow-hidden relative group bg-surface/80">
                <img
                  alt="WB"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300 opacity-95"
                  src="/wb-logo.png"
                />
                <div className="absolute bottom-3 left-3/4">
                  <span className="relative flex size-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75"></span>
                    <span className="relative inline-flex size-3 rounded-full bg-green-600"></span>
                  </span>
                </div>
                <div
                  className="w-full h-full absolute top-1 right-1 opacity-0 group-hover:top-0 group-hover:right-0 group-hover:opacity-80 transition-all duration-300 bg-[repeating-linear-gradient(45deg,#555555a6_0,transparent_1px,transparent_0,transparent_50%)] undefined"
                  style={{ backgroundSize: "14px 14px" }}
                />
                <Link href="/cv">
                  <div className="size-10 bg-foreground text-background border border-border/20 hover:text-primary absolute -top-10 -right-10 opacity-0 group/btn group-hover:top-1.5 group-hover:right-1.5 group-hover:opacity-100 transition-all duration-300 rounded-full shadow-2xl cursor-pointer flex justify-center items-center">
                    <FileUser size={18} />
                    <div className="px-1.5 py-0.5 rounded-sm border-border/40 shadow bg-foreground/80 text-xs text-nowrap text-background absolute -bottom-5 right-0 opacity-0 group-hover/btn:opacity-100 transition-all duration-300 delay-150">
                      {t.info.goToCV}
                    </div>
                  </div>
                </Link>
              </div>

              <div className="p-2 py-2.5">
                <div className="flex gap-2.5 justify-center text-secondary/90 py-4 pt-2.5">
                  {iconsData.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.25 + index * 0.05,
                          duration: 0.35,
                        }}
                      >
                        <Link
                          href={item?.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`li-${
                            index + 1
                          } hover:text-primary hover:-translate-y-0.5 transition-all duration-200 block`}
                        >
                          <Icon className="ico" size={30} />
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.45, duration: 0.35 }}
                >
                  <a
                    className="w-full p-0.5 rounded-full bg-muted text-text border border-border flex justify-between items-center group hover:text-primary hover:border-primary/30 transition-all duration-300"
                    href={`https://wa.me/${PHONE_NUMBER}`}
                  >
                    <p className="text-base sm:text-lg pl-3 font-rajdhani">
                      {t.info.contactMe}
                    </p>
                    <button
                      type="button"
                      className="p-2 bg-foreground text-background rounded-full cursor-pointer group-hover:text-primary transition-all duration-300"
                    >
                      <ArrowUpRight size={18} />
                    </button>
                  </a>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Greeting and Bio Box */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="w-auto border-y border-border lg:my-10 my-4 lg:px-10 px-4 flex-1 lg:mt-10 mt-10 lg:ms-5 ms-0"
          >
            <div className="w-auto h-[calc(100%+5rem)] border-x border-border lg:-mt-10 -mt-4 lg:-mb-10 -mb-4 lg:py-10 py-4 ">
              <div className="px-2 lg:px-8 py-2 lg:py-8 space-y-2.5 bg-surface/80 h-full">
                <div>
                  <h1 className="text-[2rem] md:text-[2.6rem] leading-11 font-semibold">
                    {t.info.hello} <br />
                    <div className="flex gap-2 select-none cursor-text items-center">
                      <span>{t.info.im}</span>
                      <div className="overflow-hidden text-3xl sm:text-4xl font-bold leading-tight">
                        {language === "bn" ? (
                          <span className="font-semibold text-primary">
                            বোরহান উদ্দিন
                          </span>
                        ) : language === "hi" ? (
                          <span className="font-semibold text-primary">
                            बोरहान उद्दीन
                          </span>
                        ) : language === "ar" ? (
                          <span className="font-semibold text-primary">
                            برهان الدين
                          </span>
                        ) : (
                          <span className="tracking-wide">
                            <span className="font-mono">B</span>
                            <span className="font-mono">O</span>
                            <span className="font-mono">R</span>
                            <span className="font-mono">H</span>
                            <span className="font-mono">A</span>
                            <span className="font-mono">N</span>
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="text-xl sm:text-2xl text-secondary font-medium">
                      {t.info.role}
                    </span>
                  </h1>
                </div>
                <p className="w-full leading-7 mt-6 text-justify text-secondary">
                  {t.info.bio}
                </p>

                {/* Availability & Live Time Widget */}
                <div className="mt-6 pt-5 border-t border-border/70">
                  <div className="p-3.5 md:p-4 rounded-xl border border-border/80 bg-muted/40 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                      <div className="inline-flex items-center gap-2">
                        <span className="relative flex size-2.5 shrink-0">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full size-2.5 bg-emerald-500" />
                        </span>
                        <span className="text-xs md:text-sm font-semibold text-foreground">
                          {t.info.availableTitle}
                        </span>
                      </div>
                      <span className="text-[11px] md:text-xs text-secondary">
                        {t.info.availableSubtitle}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-border/60">
                      <div className="space-y-0.5">
                        <span className="text-[10px] uppercase tracking-wider text-secondary/80 flex items-center gap-1">
                          <Clock size={11} className="text-primary shrink-0" />
                          <span>{t.info.myTime}</span>
                        </span>
                        <p className="font-mono text-xs md:text-sm font-semibold text-foreground">
                          {times ? times.my : "--:--"}
                        </p>
                      </div>

                      <div className="space-y-0.5 border-x border-border/60 px-2.5">
                        <span className="text-[10px] uppercase tracking-wider text-secondary/80 flex items-center gap-1">
                          <Clock size={11} className="text-primary shrink-0" />
                          <span>{t.info.yourTime}</span>
                        </span>
                        <p className="font-mono text-xs md:text-sm font-semibold text-foreground">
                          {times ? times.yours : "--:--"}
                        </p>
                      </div>

                      <div className="space-y-0.5 pl-1">
                        <span className="text-[10px] uppercase tracking-wider text-secondary/80 flex items-center gap-1">
                          <Zap size={11} className="text-primary shrink-0" />
                          <span>{t.info.replies}</span>
                        </span>
                        <p className="font-mono text-xs md:text-sm font-semibold text-primary">
                          {t.info.replyTime}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </SingleBlockSection>
    </div>
  );
}

export default Info;
