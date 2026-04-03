import { motion } from "motion/react";
import { ArrowRight, Thermometer, FileText, ExternalLink } from "lucide-react";

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7"
        >
          <span className="font-mono text-accent tracking-[0.2em] text-xs uppercase mb-4 block font-bold">
            PhD Candidate & Researcher
          </span>
          <h1 className="text-6xl md:text-7xl font-serif font-bold text-primary tracking-tight leading-[0.95] mb-8">
            Exploring <span className="italic text-slate-500">Heat Transfer</span> and Energy Systems.
          </h1>
          <p className="text-lg text-slate-600 max-w-xl leading-relaxed mb-10 font-display">
            Advancing sustainable thermal management through computational fluid dynamics and experimental thermodynamics. Focused on high-flux heat dissipation for next-generation power electronics.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button className="bg-primary text-white px-8 py-4 rounded-md font-mono text-sm tracking-widest hover:shadow-xl hover:-translate-y-0.5 transition-all">
              READ PUBLICATIONS
            </button>
            <button className="border border-slate-200 text-primary px-8 py-4 rounded-md font-mono text-sm tracking-widest hover:bg-slate-50 transition-all">
              VIEW PROJECTS
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative z-10">
            <img
              src="https://picsum.photos/seed/researcher/800/1000"
              alt="Researcher Portrait"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-full h-full bg-slate-200 rounded-2xl -z-10"></div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute top-12 -left-12 p-6 bg-white shadow-xl rounded-xl z-20 hidden md:block border border-slate-100"
          >
            <Thermometer className="text-accent w-6 h-6 mb-2" />
            <p className="font-mono text-[10px] uppercase tracking-tighter text-slate-400 font-bold">Core Focus</p>
            <p className="font-display font-bold text-primary">Thermal Conductivity</p>
          </motion.div>
        </motion.div>
      </section>

      {/* Current Research Bento Grid */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl font-serif font-bold text-primary mb-2">Current Research</h2>
              <div className="h-1 w-20 bg-accent"></div>
            </div>
            <a href="#" className="font-display text-sm font-bold text-primary hover:underline underline-offset-8 flex items-center gap-2">
              Explore Laboratory <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div 
              whileHover={{ y: -5 }}
              className="md:col-span-2 bg-white p-10 rounded-2xl flex flex-col justify-between group cursor-pointer shadow-sm hover:shadow-md transition-all border border-slate-100"
            >
              <div>
                <span className="font-mono text-[10px] uppercase text-accent mb-4 block font-bold">Project 01</span>
                <h3 className="font-serif text-3xl font-bold text-primary mb-4 leading-tight">Phase-Change Materials for Lithium-Ion Battery Cooling</h3>
                <p className="text-slate-500 mb-8 line-clamp-3 font-display">Investigating the integration of organic paraffin composites to mitigate thermal runaway risks in high-capacity energy storage units.</p>
              </div>
              <div className="h-64 w-full bg-slate-100 rounded-xl overflow-hidden relative">
                <img
                  src="https://picsum.photos/seed/battery/1200/600"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  alt="Research Visual"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors"></div>
              </div>
            </motion.div>

            <div className="bg-primary p-10 rounded-2xl text-white flex flex-col justify-between shadow-xl">
              <div>
                <span className="font-mono text-[10px] uppercase text-slate-400 mb-4 block font-bold">Project 02</span>
                <h3 className="font-serif text-3xl font-bold mb-4 leading-tight">Microchannel Heat Sink Optimization</h3>
                <p className="text-slate-300 text-sm leading-relaxed font-display">Topology optimization for high-density heat removal in Gallium Nitride (GaN) semiconductors.</p>
              </div>
              <div className="mt-8">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest">Progress</span>
                  <span className="font-mono text-[10px]">75% Complete</span>
                </div>
                <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "75%" }}
                    className="h-full bg-accent"
                  />
                </div>
              </div>
            </div>

            <motion.div 
              whileHover={{ backgroundColor: "var(--color-accent)", color: "white" }}
              className="bg-slate-200 p-10 rounded-2xl group transition-all duration-300 cursor-pointer"
            >
              <span className="font-mono text-[10px] uppercase text-slate-500 group-hover:text-white/80 mb-4 block font-bold">Project 03</span>
              <h3 className="font-serif text-2xl font-bold text-primary group-hover:text-white mb-4">Cryogenic Fluid Dynamics</h3>
              <p className="text-slate-600 group-hover:text-white/90 mb-6 text-sm font-display">Modeling turbulent heat transfer in liquid nitrogen cooling systems for aerospace applications.</p>
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                <ArrowRight className="w-6 h-6" />
              </div>
            </motion.div>

            <div className="md:col-span-2 bg-white p-10 rounded-2xl border-l-4 border-accent shadow-sm flex items-center justify-between gap-8 border border-slate-100">
              <div className="max-w-md">
                <h3 className="font-serif text-2xl font-bold text-primary mb-2">Interfacial Thermal Resistance</h3>
                <p className="text-sm text-slate-500 font-display">A computational study of phonon transport across metal-semiconductor interfaces using Molecular Dynamics simulations.</p>
              </div>
              <div className="hidden sm:block text-right">
                <span className="text-6xl font-bold text-slate-100 font-serif">2024</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Publications */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16">
          <div className="lg:col-span-1">
            <h2 className="text-4xl font-serif font-bold text-primary mb-6">Latest Publications</h2>
            <p className="text-sm text-slate-500 leading-relaxed mb-8 font-display">Peer-reviewed articles published in high-impact journals including Journal of Heat Transfer and Applied Thermal Engineering.</p>
            <button className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-primary font-bold group uppercase">
              Full Bibliography 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <div className="lg:col-span-3 space-y-12">
            {[
              {
                date: "2024.03",
                title: "Enhanced Boiling Heat Transfer on Laser-Textured Copper Surfaces",
                journal: "International Journal of Thermal Sciences, Vol. 192, Part A.",
                tags: ["Experimental", "Heat Flux"]
              },
              {
                date: "2023.11",
                title: "A Comparative Study on Liquid Cooling Plates for EV Batteries",
                journal: "Energy Conversion and Management, Issue 295.",
                tags: ["E-Mobility", "Simulation"]
              },
              {
                date: "2023.08",
                title: "Effect of Nanoparticle Shape on Thermophysical Properties of Nanofluids",
                journal: "Thermal Science and Engineering Progress, Vol. 42.",
                tags: ["Nanofluids"]
              }
            ].map((pub, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start pb-12 border-b border-slate-100 last:border-0"
              >
                <div className="md:col-span-2 font-mono text-slate-400 text-sm font-bold">{pub.date}</div>
                <div className="md:col-span-8">
                  <h4 className="font-display font-bold text-xl text-primary mb-2 hover:text-accent cursor-pointer transition-colors">{pub.title}</h4>
                  <p className="text-sm text-slate-500 italic mb-4 font-serif">{pub.journal}</p>
                  <div className="flex flex-wrap gap-2">
                    {pub.tags.map(tag => (
                      <span key={tag} className="bg-slate-100 px-3 py-1 text-[10px] font-mono text-slate-500 rounded uppercase font-bold">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="md:col-span-2 text-right">
                  <button className="p-2 rounded-full hover:bg-slate-50 transition-colors text-slate-400 hover:text-primary">
                    <FileText className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Insights */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif font-bold mb-4">Recent Insights</h2>
            <p className="text-slate-400 font-display">Reflections on thermodynamics, pedagogy, and the future of energy.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                date: "May 12, 2024",
                title: "The Entropy of Modern Education: A Researcher's Perspective",
                excerpt: "Reflecting on how we teach thermodynamics in an era of rapid computational shifts and AI assistance...",
                img: "https://picsum.photos/seed/insight1/600/400"
              },
              {
                date: "April 28, 2024",
                title: "Why High-Flux Cooling is the Bottleneck for AI Hardware",
                excerpt: "As computational power grows exponentially, the physics of removing heat from small areas becomes our greatest challenge...",
                img: "https://picsum.photos/seed/insight2/600/400"
              },
              {
                date: "April 05, 2024",
                title: "Experimental Serendipity: Lessons from the Laboratory",
                excerpt: "When the data doesn't match the model, the real science begins. Lessons learned from three years of lab work...",
                img: "https://picsum.photos/seed/insight3/600/400"
              }
            ].map((post, i) => (
              <motion.article 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white/5 rounded-2xl overflow-hidden group border border-white/10"
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={post.img}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    alt={post.title}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-accent mb-3 block font-bold">{post.date}</span>
                  <h3 className="font-serif text-2xl font-bold mb-4 leading-tight group-hover:text-accent transition-colors">{post.title}</h3>
                  <p className="text-sm text-slate-400 mb-6 line-clamp-3 font-display leading-relaxed">{post.excerpt}</p>
                  <a href="#" className="inline-flex items-center gap-2 font-mono text-[10px] tracking-widest text-white hover:text-accent transition-colors uppercase font-bold group/link">
                    Read Article <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
