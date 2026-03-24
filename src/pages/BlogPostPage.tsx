import { useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { blogPosts } from "@/data/blogPosts";

const fade = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const BlogPostPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  if (!post) return <Navigate to="/" replace />;

  const otherPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <div className="bg-[hsl(40,20%,98%)]">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-0">
        <div className="max-w-3xl mx-auto px-6 lg:px-10 pb-14">
          <motion.div {...fade} transition={{ duration: 0.5 }}>
            <Link
              to="/journal"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[hsl(162,28%,38%)] hover:text-[hsl(162,28%,28%)] transition-colors mb-10"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
              Journal
            </Link>
          </motion.div>

          <motion.div {...fade} transition={{ duration: 0.5, delay: 0.05 }}>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[11px] tracking-wide text-[hsl(162,28%,42%)] bg-[hsl(162,18%,93%)] px-3 py-1 rounded-full">
                {post.tag}
              </span>
              <span className="text-[11px] uppercase tracking-[0.15em] text-[hsl(220,8%,58%)]">{post.date}</span>
              <span className="text-[hsl(220,10%,82%)]">·</span>
              <span className="text-[11px] uppercase tracking-[0.15em] text-[hsl(220,8%,58%)]">{post.readTime} read</span>
            </div>
          </motion.div>

          <motion.h1
            {...fade}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-[clamp(2rem,5vw,3.4rem)] font-light text-[hsl(220,15%,11%)] leading-[1.08] mb-8"
          >
            {post.title}
          </motion.h1>

          <motion.p
            {...fade}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-[16px] leading-[1.85] text-[hsl(220,8%,42%)] font-light border-l-2 border-[hsl(162,28%,38%)]/40 pl-5 italic"
          >
            {post.excerpt}
          </motion.p>
        </div>

        {/* Rule */}
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <div className="h-px bg-[hsl(220,10%,90%)]" />
        </div>

        {/* Author */}
        <div className="max-w-3xl mx-auto px-6 lg:px-10 py-6 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-[hsl(162,28%,38%)] flex items-center justify-center flex-shrink-0">
            <span className="font-serif text-white font-light">{post.author.replace("Dr. ", "").charAt(0)}</span>
          </div>
          <div>
            <p className="text-[13px] font-medium text-[hsl(220,15%,11%)]">{post.author}</p>
            <p className="text-[11px] text-[hsl(162,28%,42%)]">{post.authorRole}</p>
          </div>
        </div>
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <div className="h-px bg-[hsl(220,10%,90%)]" />
        </div>
      </section>

      {/* Article body */}
      <article className="max-w-3xl mx-auto px-6 lg:px-10 py-14 space-y-7">
        {post.content.map((section, i) => {
          if (section.type === "paragraph") {
            return (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55 }}
                className="text-[15.5px] leading-[1.9] text-[hsl(220,8%,30%)] font-light"
              >
                {section.text}
              </motion.p>
            );
          }

          if (section.type === "heading") {
            return (
              <motion.h2
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55 }}
                className="font-serif text-[clamp(1.4rem,2.8vw,2rem)] font-light text-[hsl(220,15%,11%)] leading-[1.2] pt-6"
              >
                {section.text}
              </motion.h2>
            );
          }

          if (section.type === "subheading") {
            return (
              <motion.h3
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5 }}
                className="font-serif text-[1.15rem] font-light text-[hsl(162,28%,32%)] leading-[1.3] pt-2"
              >
                {section.text}
              </motion.h3>
            );
          }

          if (section.type === "list" && section.items) {
            return (
              <motion.ul
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55 }}
                className="space-y-3 pl-0"
              >
                {section.items.map((item, j) => (
                  <li key={j} className="flex gap-3 text-[15px] leading-[1.8] text-[hsl(220,8%,30%)] font-light">
                    <span className="mt-[0.55em] w-1.5 h-1.5 rounded-full bg-[hsl(162,28%,42%)] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </motion.ul>
            );
          }

          if (section.type === "callout") {
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55 }}
                className="bg-[hsl(162,18%,95%)] border border-[hsl(162,28%,38%)]/15 rounded-xl px-7 py-6"
              >
                <p className="text-[15px] leading-[1.85] text-[hsl(162,28%,28%)] font-light italic">
                  {section.text}
                </p>
              </motion.div>
            );
          }

          return null;
        })}
      </article>

      {/* Divider */}
      <div className="max-w-3xl mx-auto px-6 lg:px-10">
        <div className="h-px bg-[hsl(220,10%,90%)]" />
      </div>

      {/* More articles */}
      {otherPosts.length > 0 && (
        <section className="max-w-3xl mx-auto px-6 lg:px-10 py-16">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[hsl(162,28%,38%)] mb-8">More from the journal</p>
          <div className="grid sm:grid-cols-2 gap-px bg-[hsl(220,10%,90%)]">
            {otherPosts.map((p) => (
              <Link
                key={p.slug}
                to={`/blog/${p.slug}`}
                className="bg-[hsl(40,20%,98%)] p-7 group hover:bg-[hsl(162,18%,96%)] transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] uppercase tracking-[0.15em] text-[hsl(220,8%,58%)]">{p.date}</span>
                  <span className="text-[11px] tracking-wide text-[hsl(162,28%,42%)] bg-[hsl(162,18%,93%)] px-2.5 py-0.5 rounded-full">
                    {p.tag}
                  </span>
                </div>
                <h4 className="font-serif text-[1.15rem] font-light text-[hsl(220,15%,11%)] leading-[1.3] mb-2 group-hover:text-[hsl(162,28%,32%)] transition-colors duration-300">
                  {p.title}
                </h4>
                <p className="text-[12px] text-[hsl(162,28%,42%)] mt-4 group-hover:translate-x-1 transition-transform duration-200 inline-block">
                  Read →
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-[hsl(220,15%,11%)] py-16">
        <div className="max-w-3xl mx-auto px-6 lg:px-10 text-center">
          <p className="font-serif text-[clamp(1.6rem,3.5vw,2.4rem)] font-light text-white mb-4">
            Have a question about your dental health?
          </p>
          <p className="text-[14px] text-white/45 font-light mb-7 max-w-md mx-auto">
            Book a 45-minute consultation — no pressure, no commitment.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center bg-[hsl(162,28%,38%)] text-white text-[13px] font-medium tracking-wide px-7 py-3.5 rounded-full hover:bg-[hsl(162,28%,32%)] transition-colors"
          >
            Book a consultation
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPostPage;
