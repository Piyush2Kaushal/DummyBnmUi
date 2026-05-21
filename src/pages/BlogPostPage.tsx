import { useParams, Link } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, Calendar, Clock, Tag, BookOpen } from "lucide-react";
import { blogPosts, getCategoryColor } from "@/lib/blogData";

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="container-page py-24 text-center max-w-lg mx-auto">
        <BookOpen size={40} className="mx-auto text-gray-300 mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Article not found</h1>
        <p className="text-gray-500 mb-6">This article may have moved or been removed.</p>
        <Link to="/blog" className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-xl text-sm hover:bg-blue-700 transition-colors">
          <ArrowLeft size={14} /> Back to Blog
        </Link>
      </div>
    );
  }

  const catColor = getCategoryColor(post.category);
  const related = blogPosts.filter((p) => p.category === post.category && p.slug !== slug).slice(0, 3);

  return (
    <div className="container-page py-10 lg:py-16 max-w-3xl mx-auto">
      <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 mb-8 transition-colors">
        <ArrowLeft size={14} /> Back to Blog
      </Link>

      <motion.article initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Header */}
        <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-4 ${catColor}`}>
          {post.category}
        </span>
        <h1 className="text-2xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">{post.title}</h1>

        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6">
          <div className="flex items-center gap-2">
            <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full object-cover" />
            <div>
              <div className="font-semibold text-gray-800 text-xs">{post.author.name}</div>
              <div className="text-xs text-gray-400">{post.author.role}</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar size={13} />
            {new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={13} />
            {post.readTime} min read
          </div>
        </div>

        {/* Featured image */}
        <div className="rounded-2xl overflow-hidden mb-8 aspect-[16/9]">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        </div>

        {/* Content */}
        <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed space-y-4">
          <p className="text-lg text-gray-600 font-medium leading-relaxed">{post.excerpt}</p>
          {post.content.split("\n\n").map((para, i) => (
            <p key={i} className="text-gray-700 leading-relaxed">{para}</p>
          ))}
        </div>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2 items-center">
            <Tag size={13} className="text-gray-400" />
            {post.tags.map((tag) => (
              <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        )}
      </motion.article>

      {/* Related articles */}
      {related.length > 0 && (
        <div className="mt-16 pt-8 border-t border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-6">More from {post.category}</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {related.map((rp) => (
              <Link key={rp.id} to={`/blog/${rp.slug}`}
                className="group block rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={rp.image} alt={rp.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-3">
                  <div className="text-xs font-semibold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">{rp.title}</div>
                  <div className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                    <Clock size={10} /> {rp.readTime} min
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
