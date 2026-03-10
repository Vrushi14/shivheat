"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, User, Clock, ChevronRight } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { motion } from "framer-motion";

// Update the metadata through direct title if needed or rely on parent layout

// Placeholder data for blog posts
const blogPosts = [
  {
    id: 1,
    title: "Vacuum Hardening in India: Complete Guide for Manufacturers",
    excerpt: "Complete guide to vacuum hardening in India. Learn process, benefits, industries, how to choose provider. ISO certified.",
    date: "6 March, 2026",
    author: "Shiv Heat Tech",
    image: "/vacuum.jpeg",
    slug: "vacuum-hardening-guide-india",
    category: "Technical Guide",
  }
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      {/* Hero Section */}
      <motion.section
        className="relative h-60 md:h-80 lg:h-96 bg-slate-900 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/shivhero.svg')" }}
        />
        <div className="absolute inset-0 bg-slate-900/60" />
        <motion.div
          className="relative container lg:max-w-[90rem] z-10 w-full px-4 md:px-8"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}>
          <h1 className="font-bold text-left text-5xl md:text-7xl lg:text-[6rem] text-white leading-tight uppercase tracking-tighter">
            BLOG
          </h1>
        </motion.div>
      </motion.section>

      {/* Blog Posts Grid */}
      <section className="py-20 lg:py-28 bg-[#f8f9fa]">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col h-full">
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                <div className="p-6 lg:p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 h-5">
                    <div className="flex items-center gap-1.5 whitespace-nowrap">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5 whitespace-nowrap overflow-hidden">
                      <User className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate">{post.author}</span>
                    </div>
                  </div>

                  <h2 className="text-xl font-bold text-[#0d1b2a] mb-3 line-clamp-2 hover:text-[#cc3f27] transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-gray-600 mb-6 line-clamp-3 flex-grow">
                    {post.excerpt}
                  </p>

                  <div className="mt-auto">
                    <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-[#cc3f27] font-semibold hover:text-[#0d1b2a] transition-colors group cursor-pointer">
                      Read Article
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
