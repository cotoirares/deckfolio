"use client";

import React from "react";
import Link from "next/link";
import { SlideLayout } from "./SlideLayout";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { articles, getReadingTime } from "@/data/articles";
import { formatDate } from "@/lib/utils";

export const Writing = () => {
  return (
    <SlideLayout className="justify-center">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-12 text-left"
      >
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight mb-2 text-foreground">
          writing.
        </h2>
        <p className="text-xl text-gray-500 dark:text-zinc-400">
          thoughts, notes & reflections.
        </p>
      </motion.div>

      <div className="space-y-4 max-w-3xl mx-auto md:mx-0 w-full">
        {articles.map((article, index) => (
          <motion.div
            key={article.slug}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            transition={{ delay: index * 0.05 + 0.1, duration: 0.3 }}
          >
            <Link
              href={`/writing/${article.slug}`}
              className="group relative block overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-6 md:p-8 transition-colors duration-300 hover:shadow-lg"
            >
              <div className="absolute top-0 right-0 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <ArrowUpRight className="text-blue-500" size={20} />
              </div>

              <div className="mb-3 flex items-center gap-3 text-xs tracking-wider text-gray-400 dark:text-zinc-500">
                <span className="text-blue-600 dark:text-blue-400">{article.category}</span>
                <span className="h-px w-4 bg-zinc-300 dark:bg-zinc-700" />
                <span>{formatDate(article.date)}</span>
              </div>

              <h3 className="pr-8 text-2xl md:text-3xl font-semibold tracking-tight leading-tight text-zinc-900 dark:text-white transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
                {article.title}
              </h3>

              <p className="mt-3 text-zinc-500 dark:text-zinc-400 font-light leading-relaxed line-clamp-2">
                {article.excerpt}
              </p>

              <div className="mt-5 text-sm text-gray-400 dark:text-zinc-500">
                {getReadingTime(article)} min read
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </SlideLayout>
  );
};
