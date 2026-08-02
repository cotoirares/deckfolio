"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft, Camera, ChevronDown } from "lucide-react";
import { Article, getReadingTime } from "@/data/articles";
import { ArticleContent } from "./ArticleContent";
import { formatDate } from "@/lib/utils";

export const ArticleView = ({ article }: { article: Article }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [captureMode, setCaptureMode] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const { scrollYProgress } = useScroll({ container: containerRef });
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.3,
  });

  useEffect(() => {
    document.documentElement.dataset.capture = String(captureMode);
    return () => {
      delete document.documentElement.dataset.capture;
    };
  }, [captureMode]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCaptureMode(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!showHint) return;
    const timeout = setTimeout(() => setShowHint(false), 2200);
    return () => clearTimeout(timeout);
  }, [showHint]);

  const enterCaptureMode = () => {
    setCaptureMode(true);
    setShowHint(true);
  };

  return (
    <div
      ref={containerRef}
      className="h-screen w-full overflow-y-auto overflow-x-hidden no-scrollbar bg-background"
    >
      <motion.div
        data-chrome
        style={{ scaleX: progress }}
        className="fixed top-0 left-0 right-0 z-50 h-0.5 origin-left bg-gradient-to-r from-blue-600 to-purple-600"
      />

      <Link
        data-chrome
        href="/"
        className="fixed top-6 left-6 md:top-8 md:left-12 z-50 flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-background/70 px-4 py-2 text-sm text-gray-500 dark:text-zinc-400 backdrop-blur transition-colors hover:text-foreground"
      >
        <ArrowLeft size={16} />
        <span>back</span>
      </Link>

      <button
        data-chrome
        onClick={enterCaptureMode}
        aria-label="Enter capture mode"
        className="fixed top-6 right-6 md:top-8 md:right-12 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-800 bg-background/70 text-gray-500 dark:text-zinc-400 backdrop-blur transition-colors hover:text-foreground"
      >
        <Camera size={16} />
      </button>

      <article className="mx-auto w-full max-w-3xl px-6 md:px-12">
        <header className="flex min-h-screen flex-col justify-between py-20 md:py-24">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-sm tracking-wide text-gray-400 dark:text-zinc-600"
          >
            rares cotoi — writing
          </motion.div>

          <div className="py-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
              className="mb-6 flex items-center gap-3 text-sm tracking-wider text-gray-400 dark:text-zinc-500"
            >
              <span className="text-blue-600 dark:text-blue-400">{article.category}</span>
              <span className="h-px w-6 bg-zinc-300 dark:bg-zinc-700" />
              <span>{formatDate(article.date)}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
              className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.05] text-foreground"
            >
              {article.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
              className="mt-6 text-xl md:text-3xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"
            >
              {article.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-10 flex items-center gap-3 text-sm text-gray-400 dark:text-zinc-500"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 dark:bg-zinc-800 text-sm">
                <span role="img" aria-label="animoji">👨🏻‍💻</span>
              </span>
              <span>rares</span>
              <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              <span>{getReadingTime(article)} min read</span>
            </motion.div>
          </div>

          <div className="flex items-end justify-between text-sm text-gray-400 dark:text-zinc-600">
            <span>cotoirares.ro</span>
            <ChevronDown data-chrome size={18} className="animate-bounce" />
          </div>
        </header>

        <div className="pb-24">
          <ArticleContent blocks={article.content} />
        </div>

        <footer className="border-t border-zinc-200 dark:border-zinc-800 py-16">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 dark:bg-zinc-800 text-xl">
                <span role="img" aria-label="animoji">👨🏻‍💻</span>
              </div>
              <div>
                <div className="font-medium text-foreground">rares cotoi</div>
                <div className="text-sm text-gray-400 dark:text-zinc-500">
                  developer, problem solver & youth activist
                </div>
              </div>
            </div>

            <Link
              href="/"
              className="text-sm text-blue-600 dark:text-blue-400 transition-colors hover:text-foreground"
            >
              back to the deck
            </Link>
          </div>
        </footer>
      </article>

      <AnimatePresence>
        {showHint && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none fixed bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-full bg-zinc-900/90 px-4 py-2 text-xs text-white backdrop-blur"
          >
            capture mode — press esc to exit
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
