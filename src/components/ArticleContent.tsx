"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2 } from "lucide-react";
import { ArticleBlock } from "@/data/articles";
import { cn } from "@/lib/utils";

const LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/;

const renderInline = (text: string) =>
  text
    .split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g)
    .filter(Boolean)
    .map((part, index) => {
      if (part.startsWith("**")) {
        return (
          <strong key={index} className="font-medium text-foreground">
            {part.slice(2, -2)}
          </strong>
        );
      }

      const link = LINK_PATTERN.exec(part);
      if (link) {
        return (
          <a
            key={index}
            href={link[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 dark:text-blue-400 underline decoration-blue-600/30 dark:decoration-blue-400/30 underline-offset-4 transition-colors hover:decoration-blue-600 dark:hover:decoration-blue-400"
          >
            {link[1]}
          </a>
        );
      }

      if (part.startsWith("*")) {
        return <em key={index}>{part.slice(1, -1)}</em>;
      }

      return <React.Fragment key={index}>{part}</React.Fragment>;
    });

const Block = ({ block }: { block: ArticleBlock }) => {
  switch (block.type) {
    case "heading":
      return (
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground mt-16 mb-6">
          {block.text}
        </h2>
      );

    case "paragraph":
      return (
        <p
          className={
            block.lead
              ? "text-xl md:text-2xl font-light leading-relaxed text-zinc-800 dark:text-zinc-200 mb-8"
              : "text-lg md:text-xl font-light leading-[1.8] text-zinc-600 dark:text-zinc-400 mb-6"
          }
        >
          {renderInline(block.text)}
        </p>
      );

    case "quote":
      return (
        <blockquote className="my-14 pl-6 md:pl-8 border-l-2 border-blue-500 dark:border-blue-400">
          <p className="text-2xl md:text-4xl font-medium tracking-tight leading-snug text-foreground">
            {block.text}
          </p>
        </blockquote>
      );

    case "list":
      return (
        <ul className="my-8 space-y-5">
          {block.items.map((item, index) => (
            <li key={index} className="flex gap-4">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500 dark:bg-blue-400" />
              <span className="text-lg md:text-xl font-light leading-[1.8] text-zinc-600 dark:text-zinc-400">
                {renderInline(item)}
              </span>
            </li>
          ))}
        </ul>
      );

    case "stats":
      return (
        <div
          className={cn(
            "my-14 grid gap-8 border-y border-zinc-200 dark:border-zinc-800 py-10",
            block.items.length === 4 ? "grid-cols-2 md:grid-cols-4" : "grid-cols-3"
          )}
        >
          {block.items.map((item, index) => (
            <div key={index}>
              <div className="text-4xl md:text-5xl font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                {item.value}
              </div>
              <div className="mt-2 text-xs md:text-sm tracking-wider text-zinc-400 dark:text-zinc-500">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      );

    case "problems":
      return (
        <div className="my-12 grid gap-4 md:grid-cols-2">
          {block.items.map((problem) => (
            <a
              key={problem.link}
              href={problem.link}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group relative flex flex-col overflow-hidden rounded-2xl border p-6 transition-shadow duration-300 hover:shadow-lg",
                problem.highlight
                  ? "border-blue-200 dark:border-blue-900 bg-blue-50/60 dark:bg-blue-950/20"
                  : "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900"
              )}
            >
              <div className="absolute top-0 right-0 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <ArrowUpRight className="text-blue-500" size={18} />
              </div>

              <div className="pr-8 text-xs tracking-wider text-blue-600 dark:text-blue-400">
                {problem.contest}
              </div>

              <h3 className="mt-2 text-xl font-semibold tracking-tight text-zinc-900 dark:text-white">
                {problem.name}
              </h3>

              <div className="mt-1 text-xs text-gray-400 dark:text-zinc-500">
                {problem.detail}
              </div>

              <p className="mt-4 flex-1 text-sm font-light leading-relaxed text-zinc-500 dark:text-zinc-400">
                {problem.summary}
              </p>

              <div className="mt-5 flex items-center gap-1.5 text-xs text-gray-400 dark:text-zinc-500">
                <Code2 size={13} />
                <span>kilonova.ro</span>
              </div>
            </a>
          ))}
        </div>
      );

    case "image":
      return (
        <figure className="my-12">
          <div className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
            <Image
              src={block.src}
              alt={block.alt}
              width={1600}
              height={1000}
              sizes="(max-width: 768px) 100vw, 768px"
              className="h-auto w-full"
            />
          </div>
          {block.caption && (
            <figcaption className="mt-3 text-center text-sm text-gray-400 dark:text-zinc-500">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );

    case "divider":
      return (
        <div className="my-16 flex justify-center gap-2">
          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700"
            />
          ))}
        </div>
      );
  }
};

export const ArticleContent = ({ blocks }: { blocks: ArticleBlock[] }) => {
  return (
    <div>
      {blocks.map((block, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-64px" }}
          transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
        >
          <Block block={block} />
        </motion.div>
      ))}
    </div>
  );
};
