import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, Search } from "lucide-react";
import { useState } from "react";
import { categories } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function CategoriesPage() {
  const [q, setQ] = useState("");
  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(q.toLowerCase()) || c.tagline.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="container-page py-10 lg:py-14">
      <div className="text-center mb-10">
        <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-3">50,000+ Products</div>
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">All Part Categories</h1>
        <p className="text-gray-500 mt-3 max-w-xl mx-auto">OEM-grade replacements, precision tools, and microsoldering supplies — all bench-tested, all warranted.</p>
        <div className="relative max-w-md mx-auto mt-6">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search categories…"
            className="w-full h-11 pl-10 pr-4 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none text-sm"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-gray-500 py-16">No categories match "{q}"</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((cat, i) => (
            <motion.div key={cat.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <Link to={`/category/${cat.slug}`}
                className="group relative block rounded-2xl overflow-hidden border border-gray-100 bg-white hover:shadow-[0_8px_30px_rgba(0,0,0,0.10)] transition-all"
              >
                <div className={`relative h-40 bg-gradient-to-r ${cat.accent} overflow-hidden`}>
                  <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 group-hover:scale-105 transition-all duration-500" />
                  <div className="relative p-5 flex items-end h-full">
                    <div>
                      <div className="text-3xl mb-1">{cat.icon}</div>
                      <h3 className="text-lg font-bold text-white">{cat.name}</h3>
                    </div>
                    {cat.badge && (
                      <span className="absolute top-3 right-3 text-[10px] font-bold text-white bg-white/25 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/30">
                        {cat.badge}
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500">{cat.tagline}</p>
                    <p className="text-xs font-semibold text-gray-700 mt-1">{cat.productCount} products</p>
                  </div>
                  <div className="w-8 h-8 rounded-full border border-gray-200 group-hover:border-blue-400 group-hover:bg-blue-600 flex items-center justify-center transition-all">
                    <ArrowRight size={14} className="text-gray-400 group-hover:text-white transition-colors" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
