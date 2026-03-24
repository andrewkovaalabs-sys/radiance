import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { blogPosts } from "@/data/blogPosts";

const fade = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.6 },
};

const allTags = ["All", ...Array.from(new Set(blogPosts.map((p) => p.tag)))];

const JournalPage = () => {
  const [activeTag, setActiveTag] = useState("All");

  const filtered = activeTag === "All"
    ? blogPosts
    : blogPosts.filter((p) => p.tag === activeTag);

  const [featured, ...rest] = filtered;

  return (
    <div className="bg-[hsl(40,20%,98%)]">
      <Header />

      {/* ── Hero ── */}
      <section className="pt-36 pb-20 max-w-6xl mx-auto px-6 lg:px-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[11px] uppercase tracking-[0.22em] text-[hsl(162,28%,38%)] mb-5"
        >
          Journal
        </motion.p>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="font-serif font-light text-[hsl(220,15%,11%)] leading-[1.05]"
            style={{ fontSize: "clamp(2.8rem,6vw,5rem)" }}
          >
            Dental insights,
            <br />
            <span className="italic text-[hsl(162,28%,38%)]">plainly told.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-[14px] font-light text-[hsl(220,8%,48%)] max-w-xs leading-relaxed md:text-right"
          >
            Evidence-based articles on oral health, treatments, and what to expect from modern dentistry.
          </motion.p>
        </div>
      </section>

      {/* ── Tag filter ── */}
      <div className="border-t border-[hsl(220,10%,90%)] sticky top-[65px] z-30 bg-[hsl(40,20%,98%)]/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-none">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`shrink-0 text-[12px] font-medium tracking-wide px-5 py-2 rounded-full transition-all duration-200 ${
                  activeTag === tag
                    ? "bg-[hsl(162,28%,38%)] text-white shadow-[0_3px_12px_hsl(162,28%,38%)/25%]"
                    : "text-[hsl(220,8%,48%)] hover:text-[hsl(220,15%,18%)] hover:bg-[hsl(220,10%,93%)]"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTag}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            {/* ── Featured post ── */}
            {featured && (
              <Link to={`/blog/${featured.slug}`} className="group block mb-12">
                <div className="grid lg:grid-cols-[1.1fr_1fr] gap-0 rounded-3xl overflow-hidden border border-[hsl(220,10%,90%)] bg-white hover:border-[hsl(162,28%,42%)]/30 hover:shadow-[0_8px_40px_hsl(220,15%,11%)/8%] transition-all duration-300">

                  {/* Left: text */}
                  <div className="p-10 lg:p-14 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-7">
                        <span className="text-[11px] tracking-wide text-[hsl(162,28%,42%)] bg-[hsl(162,18%,93%)] px-3 py-1.5 rounded-full font-medium">
                          {featured.tag}
                        </span>
                        <span className="text-[11px] uppercase tracking-[0.15em] text-[hsl(220,8%,58%)]">
                          {featured.date}
                        </span>
                        <span className="text-[hsl(220,10%,80%)]">·</span>
                        <span className="text-[11px] uppercase tracking-[0.15em] text-[hsl(220,8%,58%)]">
                          {featured.readTime} read
                        </span>
                      </div>
                      <h2 className="font-serif text-[clamp(1.7rem,3.5vw,2.6rem)] font-light text-[hsl(220,15%,11%)] leading-[1.1] mb-5 group-hover:text-[hsl(162,28%,32%)] transition-colors duration-300">
                        {featured.title}
                      </h2>
                      <p className="text-[15px] font-light text-[hsl(220,8%,45%)] leading-[1.8] max-w-md">
                        {featured.excerpt}
                      </p>
                    </div>
                    <div className="mt-8 flex items-center gap-4">
                      <div className="w-9 h-9 rounded-full bg-[hsl(162,28%,38%)] flex items-center justify-center shrink-0">
                        <span className="font-serif text-white text-sm font-light">
                          {featured.author.replace("Dr. ", "").charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="text-[13px] font-medium text-[hsl(220,15%,18%)]">{featured.author}</p>
                        <p className="text-[11px] text-[hsl(162,28%,42%)]">{featured.authorRole}</p>
                      </div>
                      <div className="ml-auto flex items-center gap-1.5 text-[13px] text-[hsl(162,28%,42%)] group-hover:text-[hsl(162,28%,30%)] transition-colors">
                        Read article
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Right: decorative panel */}
                  <div className="hidden lg:flex bg-[hsl(220,15%,11%)] relative overflow-hidden items-center justify-center min-h-[340px]">
                    <div className="absolute inset-0">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[hsl(162,28%,38%)]/10" />
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] rounded-full bg-[hsl(162,28%,38%)]/8" />
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140px] h-[140px] rounded-full bg-[hsl(162,28%,38%)]/10" />
                    </div>
                    <div className="relative z-10 text-center px-10">
                      <p className="font-serif text-[4rem] font-light text-white/10 leading-none select-none">"</p>
                      <p className="font-serif text-[1.25rem] font-light text-white/80 leading-[1.5] italic mt-2">
                        {featured.excerpt.split(".")[0]}.
                      </p>
                      <div className="mt-6 w-8 h-px bg-[hsl(162,28%,50%)] mx-auto" />
                      <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-[hsl(162,40%,55%)]">Featured</p>
                    </div>
                  </div>
                </div>
              </Link>
            )}

            {/* ── Rest of posts ── */}
            {rest.length > 0 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {rest.map((post, i) => (
                  <motion.div
                    key={post.slug}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: i * 0.06 }}
                  >
                    <Link
                      to={`/blog/${post.slug}`}
                      className="group flex flex-col h-full bg-white border border-[hsl(220,10%,90%)] rounded-3xl overflow-hidden hover:border-[hsl(162,28%,42%)]/30 hover:shadow-[0_6px_28px_hsl(220,15%,11%)/8%] transition-all duration-300"
                    >
                      {/* Top colour band */}
                      <div className="h-1.5 w-full bg-gradient-to-r from-[hsl(162,28%,38%)]/40 via-[hsl(162,28%,55%)]/60 to-[hsl(162,28%,38%)]/20" />

                      <div className="p-7 flex flex-col flex-1">
                        {/* Meta */}
                        <div className="flex items-center justify-between mb-5">
                          <span className="text-[11px] tracking-wide text-[hsl(162,28%,42%)] bg-[hsl(162,18%,93%)] px-3 py-1.5 rounded-full font-medium">
                            {post.tag}
                          </span>
                          <span className="text-[11px] uppercase tracking-[0.13em] text-[hsl(220,8%,60%)]">
                            {post.date}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="font-serif text-[1.22rem] font-light text-[hsl(220,15%,11%)] leading-[1.25] mb-3 group-hover:text-[hsl(162,28%,32%)] transition-colors duration-300">
                          {post.title}
                        </h3>

                        {/* Excerpt */}
                        <p className="text-[13.5px] font-light text-[hsl(220,8%,50%)] leading-[1.75] flex-1">
                          {post.excerpt}
                        </p>

                        {/* Footer */}
                        <div className="mt-6 pt-5 border-t border-[hsl(220,10%,92%)] flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-full bg-[hsl(162,28%,38%)] flex items-center justify-center shrink-0">
                              <span className="font-serif text-white text-xs font-light">
                                {post.author.replace("Dr. ", "").charAt(0)}
                              </span>
                            </div>
                            <div>
                              <p className="text-[11.5px] font-medium text-[hsl(220,15%,20%)] leading-none">{post.author}</p>
                              <p className="text-[10.5px] text-[hsl(220,8%,60%)] mt-0.5">{post.readTime} read</p>
                            </div>
                          </div>
                          <span className="text-[12px] text-[hsl(162,28%,42%)] group-hover:translate-x-1 transition-transform duration-200 inline-block">
                            →
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}

            {filtered.length === 0 && (
              <div className="text-center py-24">
                <p className="font-serif text-xl font-light text-[hsl(220,8%,52%)]">No articles in this category yet.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Newsletter / CTA strip ── */}
      <section className="bg-[hsl(220,15%,11%)] py-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[hsl(162,40%,55%)] mb-3">Have a question?</p>
            <h2 className="font-serif text-[clamp(1.8rem,4vw,2.8rem)] font-light text-white leading-tight">
              Speak to our team directly.
            </h2>
            <p className="mt-3 text-[14px] font-light text-white/50 max-w-sm leading-relaxed">
              Our first consultations are 45 minutes — no pressure, no commitment.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[hsl(162,28%,38%)] text-white text-[13px] font-medium tracking-wide px-8 py-4 rounded-full hover:bg-[hsl(162,28%,30%)] transition-all shadow-[0_4px_16px_hsl(162,28%,38%)/30%]"
            >
              Book a consultation
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 border border-white/20 text-white/70 text-[13px] font-medium tracking-wide px-7 py-4 rounded-full hover:bg-white/8 hover:text-white transition-all"
            >
              Explore services
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default JournalPage;
