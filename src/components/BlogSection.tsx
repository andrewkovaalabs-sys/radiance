import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { blogPosts } from "@/data/blogPosts";

const BlogSection = () => {
  return (
    <section id="blog" className="bg-[hsl(40,20%,98%)] py-24 lg:py-32" style={{ scrollMarginTop: "72px" }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-[11px] uppercase tracking-[0.22em] text-[hsl(162,28%,38%)] mb-4"
            >
              Journal
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-serif text-[clamp(2.4rem,5vw,4rem)] font-light text-[hsl(220,15%,11%)] leading-[1.05]"
            >
              Dental insights.
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="self-end"
          >
            <Link
              to="/journal"
              className="text-[13px] text-[hsl(162,28%,38%)] hover:text-[hsl(162,28%,28%)] transition-colors tracking-wide"
            >
              View all articles →
            </Link>
          </motion.div>
        </div>

        {/* 2-col grid */}
        <div className="grid md:grid-cols-2 gap-px bg-[hsl(220,10%,90%)]">
          {blogPosts.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.07 }}
            >
              <Link
                to={`/blog/${post.slug}`}
                className="block bg-[hsl(40,20%,98%)] p-8 lg:p-10 group hover:bg-[hsl(162,18%,96%)] transition-colors duration-300 h-full"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[11px] uppercase tracking-[0.15em] text-[hsl(220,8%,58%)]">{post.date}</span>
                  <span className="text-[11px] tracking-wide text-[hsl(162,28%,42%)] bg-[hsl(162,18%,93%)] px-3 py-1 rounded-full">
                    {post.tag}
                  </span>
                </div>
                <h3 className="font-serif text-[1.35rem] font-light text-[hsl(220,15%,11%)] leading-[1.3] mb-3 group-hover:text-[hsl(162,28%,32%)] transition-colors duration-300">
                  {post.title}
                </h3>
                <p className="text-[14px] leading-[1.75] text-[hsl(220,8%,48%)] font-light mb-6">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-2 text-[12px] text-[hsl(162,28%,42%)]">
                  <span>{post.readTime} read</span>
                  <span className="w-3 h-px bg-current" />
                  <span className="group-hover:translate-x-1 transition-transform duration-200 inline-block">Read →</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
