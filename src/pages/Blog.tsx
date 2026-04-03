import { motion } from "motion/react";
import { Search, FolderOpen, ArrowRight, FileText, ChevronLeft, ChevronRight } from "lucide-react";

export default function Blog() {
  const categories = [
    { name: "All Articles", count: 124, active: true },
    { name: "Heat Transfer", count: 42 },
    { name: "Thermodynamics", count: 18 },
    { name: "CFD Analysis", count: 31 },
    { name: "Sustainable Energy", count: 22 },
  ];

  const articles = [
    {
      id: 1,
      category: "Heat Transfer",
      date: "Oct 24, 2023",
      title: "Non-equilibrium Molecular Dynamics: Modeling Heat Flux at the Nanoscale",
      excerpt: "This post explores the implementation of Green-Kubo relations for calculating thermal conductivity in crystalline solids. We examine how lattice vibration modes contribute to phonon transport across grain boundaries under extreme temperature gradients.",
      author: "J. Henderson, PhD",
      img: "https://picsum.photos/seed/nano/600/400"
    },
    {
      id: 2,
      category: "CFD Analysis",
      date: "Sep 15, 2023",
      title: "Turbulence Modeling in Liquid Metal Cooling Channels",
      excerpt: "An evaluation of RANS vs. LES approaches for predicting convective heat transfer coefficients in sodium-cooled reactors. Insights focus on the impact of low Prandtl number fluids on the thermal boundary layer stability.",
      author: "J. Henderson, PhD",
      img: "https://picsum.photos/seed/turbine/600/400"
    }
  ];

  return (
    <div className="pt-32 pb-20 px-6 md:px-8 max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
      {/* Left Sidebar */}
      <aside className="w-full md:w-64 flex-shrink-0">
        <div className="sticky top-32 space-y-10">
          <section>
            <h3 className="font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-6 flex items-center font-bold">
              <FolderOpen className="w-4 h-4 mr-2" />
              Categories
            </h3>
            <ul className="space-y-1">
              {categories.map((cat) => (
                <li key={cat.name}>
                  <button
                    className={`w-full text-left px-4 py-2 rounded-lg font-display text-sm flex justify-between items-center transition-all ${
                      cat.active
                        ? "bg-primary text-white shadow-lg"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {cat.name}
                    <span className={`text-[10px] font-mono ${cat.active ? "text-white/60" : "text-slate-400"}`}>
                      {cat.count}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-slate-50 p-6 rounded-2xl border-l-4 border-accent shadow-sm">
            <h4 className="font-serif text-lg font-bold text-primary mb-2">Research Digest</h4>
            <p className="text-slate-500 text-xs leading-relaxed mb-4 font-display">
              Get monthly summaries of computational fluid dynamics breakthroughs and thermal management insights.
            </p>
            <div className="space-y-2">
              <input
                type="email"
                placeholder="edu.address@univ.edu"
                className="w-full text-xs p-3 rounded-lg bg-white border border-slate-200 focus:ring-1 focus:ring-primary outline-none"
              />
              <button className="w-full bg-primary text-white py-3 rounded-lg text-[10px] font-mono font-bold uppercase tracking-widest hover:bg-primary/90 transition-all">
                Subscribe
              </button>
            </div>
          </section>
        </div>
      </aside>

      {/* Main Content */}
      <section className="flex-grow">
        <header className="mb-12">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary tracking-tight mb-4">Latest Manuscripts</h1>
          <p className="text-slate-600 max-w-2xl leading-relaxed font-display">
            Technical explorations in phase-change materials, convective cooling, and the future of thermal storage systems.
          </p>
        </header>

        <div className="space-y-8">
          {articles.map((article) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="group bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500 flex flex-col md:flex-row border border-slate-100"
            >
              <div className="md:w-64 h-48 md:h-auto overflow-hidden">
                <img
                  src={article.img}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  alt={article.title}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-grow p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-[10px] font-bold uppercase bg-accent text-white px-2 py-0.5 rounded">
                      {article.category}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400 font-bold">{article.date}</span>
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                    {article.title}
                  </h2>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-3 font-display">
                    {article.excerpt}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 overflow-hidden">
                      <img src="https://picsum.photos/seed/author/100/100" alt="Author" referrerPolicy="no-referrer" />
                    </div>
                    <span className="font-display text-xs font-bold text-primary">By {article.author}</span>
                  </div>
                  <a href="#" className="flex items-center text-xs font-mono font-bold text-primary uppercase tracking-widest group-hover:gap-2 transition-all">
                    Read Full Paper
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}

          {/* Text-only variation */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="group bg-slate-50 border-l-8 border-primary rounded-2xl p-8 hover:bg-white hover:shadow-lg transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-[10px] font-bold uppercase bg-slate-200 text-slate-600 px-2 py-0.5 rounded">
                Thermodynamics
              </span>
              <span className="font-mono text-[10px] text-slate-400 font-bold">Aug 30, 2023</span>
            </div>
            <h2 className="font-serif text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
              Entropy Generation Minimization in Phase-Change Storage Units
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed mb-6 font-display">
              A purely mathematical approach to optimizing the geometry of wax-based thermal batteries. By minimizing the local entropy production, we achieve a 14% increase in second-law efficiency over standard concentric designs.
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-slate-400" />
                <span className="font-serif text-xs text-slate-400 italic">Theoretical Research</span>
              </div>
              <a href="#" className="flex items-center text-xs font-mono font-bold text-primary uppercase tracking-widest group-hover:gap-2 transition-all">
                Review Equations
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          </motion.article>
        </div>

        {/* Pagination */}
        <div className="mt-16 flex items-center justify-center gap-4">
          <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="font-mono font-bold text-primary px-4 py-2 bg-slate-100 rounded-lg">1</span>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 transition-colors">2</button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 transition-colors">3</button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 transition-colors">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
}
