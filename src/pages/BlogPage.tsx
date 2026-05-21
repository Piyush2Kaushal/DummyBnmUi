import { useState, useMemo } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { Calendar, Clock, ArrowRight, BookOpen, Search, ChevronRight } from "lucide-react";
import {
  blogPosts,
  allCategories,
  getCategoryColor,
  getCategoryDot,
  type BlogCategory,
} from "@/lib/blogData";
import { cn } from "@/lib/utils";

function BlogCard({ post, index }: { post: (typeof blogPosts)[0]; index: number }) {
  const catColor = getCategoryColor(post.category);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-gray-100 hover:-translate-y-1 transition-all duration-300"
    >
      {/* Image */}
      <Link to={`/blog/${post.slug}`} className="block relative overflow-hidden aspect-[16/9]">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <span
          className={cn(
            "absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold",
            catColor
          )}
        >
          {post.category}
        </span>
      </Link>

      {/* Body */}
      <div className="p-5">
        {/* Meta */}
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
          <span className="flex items-center gap-1.5">
            <Calendar size={12} />
            {new Date(post.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
          <span className="w-px h-3 bg-gray-200" />
          <span className="flex items-center gap-1.5">
            <Clock size={12} />
            {post.readTime} min read
          </span>
        </div>

        {/* Title */}
        <h3 className="text-gray-900 font-bold text-base leading-snug mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mb-4">{post.excerpt}</p>

        {/* Author + CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-50">
          <div className="flex items-center gap-2.5">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-7 h-7 rounded-full object-cover ring-1 ring-gray-100"
            />
            <div>
              <p className="text-xs font-semibold text-gray-800 leading-none">{post.author.name}</p>
              <p className="text-[11px] text-gray-400 mt-0.5">{post.author.role}</p>
            </div>
          </div>
          <Link
            to={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors"
          >
            Read More <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

function FeaturedCard({ post }: { post: (typeof blogPosts)[0] }) {
  const catColor = getCategoryColor(post.category);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="group relative bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:shadow-gray-200 transition-all duration-300 lg:grid lg:grid-cols-2"
    >
      {/* Image */}
      <Link to={`/blog/${post.slug}`} className="block relative overflow-hidden aspect-[16/10] lg:aspect-auto lg:min-h-[320px]">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent" />
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="px-2.5 py-1 bg-blue-600 text-white text-xs font-bold rounded-full uppercase tracking-wide">
            Featured
          </span>
          <span className={cn("px-2.5 py-1 rounded-full text-xs font-semibold", catColor)}>
            {post.category}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="p-7 lg:p-10 flex flex-col justify-center">
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
          <span className="flex items-center gap-1.5">
            <Calendar size={12} />
            {new Date(post.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
          <span className="w-px h-3 bg-gray-200" />
          <span className="flex items-center gap-1.5">
            <Clock size={12} />
            {post.readTime} min read
          </span>
        </div>

        <h2 className="text-xl lg:text-2xl font-bold text-gray-900 leading-tight mb-3 group-hover:text-blue-600 transition-colors">
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
        </h2>
        <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3">{post.excerpt}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-9 h-9 rounded-full object-cover ring-2 ring-gray-100"
            />
            <div>
              <p className="text-sm font-semibold text-gray-800">{post.author.name}</p>
              <p className="text-xs text-gray-400">{post.author.role}</p>
            </div>
          </div>
          <Link
            to={`/blog/${post.slug}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors"
          >
            Read Article <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<BlogCategory | "All">("All");
  const [searchQuery, setSearchQuery] = useState("");

  const featured = blogPosts.filter((p) => p.featured);

  const filtered = useMemo(() => {
    return blogPosts
      .filter((p) => !p.featured || activeCategory !== "All" || searchQuery !== "")
      .filter((p) => activeCategory === "All" || p.category === activeCategory)
      .filter(
        (p) =>
          searchQuery === "" ||
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
      );
  }, [activeCategory, searchQuery]);

  // When filtering, show all matched posts (no featured separation)
  const isFiltering = activeCategory !== "All" || searchQuery !== "";
  const gridPosts = isFiltering ? filtered : blogPosts.filter((p) => !p.featured);

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-[#0A0F2C] via-[#0D1845] to-[#0A1628] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-gray-400 mb-8">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight size={12} />
            <span className="text-blue-300">Blog</span>
          </nav>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-blue-500/15 border border-blue-400/25 rounded-full px-4 py-1.5 mb-5">
              <BookOpen size={14} className="text-blue-300" />
              <span className="text-blue-300 text-sm font-medium">MobileSentrix Blog</span>
            </div>
            <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4 leading-tight">
              Repair Knowledge,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                Industry Insights
              </span>
            </h1>
            <p className="text-gray-300 text-base lg:text-lg leading-relaxed">
              Repair guides, market analysis, and business growth tips from the UK's leading mobile parts supplier. Written by technicians, for technicians.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-10 lg:py-14">
        {/* ── Search + Filter Bar ───────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-10">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
            <input
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setActiveCategory("All");
              }}
              placeholder="Search articles…"
              className="w-full h-10 pl-10 pr-4 rounded-xl border border-gray-200 bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none text-sm"
            />
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => { setActiveCategory("All"); setSearchQuery(""); }}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border",
                activeCategory === "All" && searchQuery === ""
                  ? "bg-[#0A0F2C] text-white border-[#0A0F2C]"
                  : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
              )}
            >
              All Posts
            </button>
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setSearchQuery(""); }}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border flex items-center gap-1.5",
                  activeCategory === cat && searchQuery === ""
                    ? "bg-[#0A0F2C] text-white border-[#0A0F2C]"
                    : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
                )}
              >
                <span className={cn("w-1.5 h-1.5 rounded-full", getCategoryDot(cat))} />
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ── Featured Posts ───────────────────────────────────────────── */}
        {!isFiltering && featured.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Featured</span>
              <div className="flex-1 h-px bg-gray-100" />
            </div>
            <div className="space-y-6">
              {featured.map((post) => (
                <FeaturedCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        )}

        {/* ── All / Filtered Posts Grid ─────────────────────────────── */}
        {gridPosts.length === 0 && isFiltering ? (
          <div className="py-20 text-center">
            <p className="text-gray-400 text-lg font-medium">No articles found</p>
            <p className="text-gray-400 text-sm mt-2">
              Try a different search term or category.
            </p>
            <button
              onClick={() => { setActiveCategory("All"); setSearchQuery(""); }}
              className="mt-5 text-sm text-blue-600 hover:underline font-medium"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            {!isFiltering && (
              <div className="flex items-center gap-2 mb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  Latest Articles
                </span>
                <div className="flex-1 h-px bg-gray-100" />
              </div>
            )}
            {isFiltering && (
              <p className="text-sm text-gray-500 mb-6">
                {gridPosts.length} article{gridPosts.length !== 1 ? "s" : ""} found
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gridPosts.map((post, i) => (
                <BlogCard key={post.id} post={post} index={i} />
              ))}
            </div>
          </>
        )}

        {/* ── Newsletter CTA ───────────────────────────────────────────── */}
        <div className="mt-16 rounded-2xl bg-[#0A0F2C] p-8 lg:p-12 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/25 rounded-full px-3 py-1 mb-4">
            <BookOpen size={12} className="text-blue-300" />
            <span className="text-blue-300 text-xs font-medium">Stay Updated</span>
          </div>
          <h3 className="text-white text-xl lg:text-2xl font-bold mb-2">
            Get repair guides in your inbox
          </h3>
          <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto">
            Join 4,200+ UK repair professionals. New guides, product launches and trade deals — fortnightly, no spam.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 text-sm"
            />
            <button className="w-full sm:w-auto h-11 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm transition-colors shrink-0">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}