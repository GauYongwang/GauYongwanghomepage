import { motion } from "motion/react";
import { Thermometer, Clock, ChevronRight, Calculator, BarChart3, Tag } from "lucide-react";

export default function Article() {
  const toc = [
    { id: "abstract", name: "Abstract" },
    { id: "introduction", name: "1.0 Introduction" },
    { id: "methodology", name: "2.0 Governing Equations" },
    { id: "simulations", name: "3.0 Numerical Simulations" },
    { id: "results", name: "4.0 Empirical Results" },
    { id: "conclusion", name: "5.0 Conclusion" },
  ];

  return (
    <div className="pt-32 pb-24 px-6 md:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-32 space-y-12">
            <div className="space-y-4">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-accent bg-accent/10 px-3 py-1 rounded-full">
                Heat Transfer
              </span>
              <div className="space-y-1">
                <p className="font-mono text-[10px] text-slate-400 uppercase tracking-tighter font-bold">Published</p>
                <p className="font-display text-sm font-bold text-primary">October 24, 2024</p>
              </div>
              <div className="space-y-1 border-t border-slate-100 pt-4">
                <p className="font-mono text-[10px] text-slate-400 uppercase tracking-tighter font-bold">Read Time</p>
                <p className="font-display text-sm font-bold text-primary">14 Minutes</p>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-300">Contents</h4>
              <ul className="space-y-4 font-display text-sm text-slate-500">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="hover:text-primary transition-colors flex items-center gap-2 group">
                      <span className="w-1 h-1 bg-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        {/* Article Content */}
        <article className="lg:col-span-9 max-w-3xl">
          <header className="space-y-8 mb-16">
            <h1 className="font-serif text-5xl md:text-6xl text-primary leading-[1.1] tracking-tight">
              Kinetic Analysis of Non-Newtonian Fluid Heat Transfer in Micro-Channels
            </h1>
            <div className="flex items-center gap-4 py-4 border-b border-slate-100">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-100">
                <img src="https://picsum.photos/seed/author/100/100" alt="Author" referrerPolicy="no-referrer" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-primary">Julian V. Sterling, PhD Candidate</p>
                <p className="font-mono text-[10px] text-slate-400 font-bold uppercase">Department of Mechanical Engineering, ETH Zürich</p>
              </div>
            </div>
          </header>

          <div className="space-y-12 text-slate-600 leading-relaxed text-lg font-display">
            <section id="abstract" className="bg-slate-50 p-8 rounded-2xl italic text-primary border-l-4 border-accent">
              Our study explores the transient thermal characteristics of power-law fluids within confined micro-environments. By modulating Reynolds numbers between 100 and 500, we observe significant deviations from classical Nusselt predictions.
            </section>

            <section id="introduction" className="space-y-6">
              <h2 className="font-serif text-3xl text-primary mt-12">1.0 Introduction</h2>
              <p>
                The efficiency of thermal management systems in next-generation electronics hinges on the precise manipulation of liquid coolants at the sub-millimeter scale. Conventional laminar flow models often fail to account for the shear-thinning behavior observed in polymer-based thermal interfaces.
              </p>
              <p>
                As heat fluxes exceed 500 W/cm², the boundary layer interaction becomes the dominant factor in overall resistance. This paper addresses the gap in predictive modeling for non-Newtonian convection under varying pressure gradients.
              </p>
            </section>

            <figure className="my-16 space-y-4">
              <div className="bg-slate-100 rounded-2xl overflow-hidden aspect-video group shadow-inner">
                <img
                  src="https://picsum.photos/seed/fluid/1200/800"
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                  alt="Thermal Visualization"
                  referrerPolicy="no-referrer"
                />
              </div>
              <figcaption className="font-mono text-[10px] text-slate-400 italic pl-4 border-l-2 border-slate-200 uppercase font-bold">
                Fig 1.2: Cross-sectional temperature distribution within a 500μm silicon micro-channel under steady-state heat flux.
              </figcaption>
            </figure>

            <section id="methodology" className="space-y-6">
              <h2 className="font-serif text-3xl text-primary mt-12">2.0 Governing Equations</h2>
              <p>
                The conservation of energy for an incompressible, non-Newtonian flow is defined by the following relation, accounting for viscous dissipation effects:
              </p>
              <div className="bg-primary text-white p-10 my-8 rounded-2xl flex items-center justify-center shadow-xl overflow-x-auto">
                <div className="font-mono text-xl tracking-wider whitespace-nowrap">
                  ρ c_p ( ∂T/∂t + u · ∇T ) = k ∇²T + Φ
                </div>
              </div>
              <p>
                Where Φ represents the viscous dissipation term, which becomes non-negligible in high-velocity micro-flows of shear-thinning fluids. The integration of this term allows for a more accurate derivation of the localized heat transfer coefficient.
              </p>
            </section>

            <section id="simulations" className="space-y-8">
              <h2 className="font-serif text-3xl text-primary mt-12">3.0 Numerical Simulations</h2>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 space-y-6">
                <div className="flex justify-between items-end">
                  <div>
                    <h5 className="font-mono text-[10px] font-bold text-slate-300 uppercase tracking-widest">Dataset: Sim-Alpha-9</h5>
                    <h4 className="font-serif text-xl text-primary">Thermal Flux Convergence</h4>
                  </div>
                  <div className="flex gap-2">
                    <span className="w-3 h-3 rounded-full bg-primary"></span>
                    <span className="w-3 h-3 rounded-full bg-accent"></span>
                  </div>
                </div>
                <div className="h-64 border-l border-b border-slate-100 relative flex items-end px-4 gap-4">
                  {[40, 65, 85, 70, 95, 55].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      className={`flex-1 rounded-t-lg ${i === 2 ? "bg-primary" : i === 4 ? "bg-accent" : "bg-slate-200"}`}
                    />
                  ))}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <p className="font-mono text-[10px] uppercase text-slate-300 opacity-50 tracking-[0.5em] font-bold">Simulation Data Plot</p>
                  </div>
                </div>
                <p className="font-display text-xs text-slate-400 text-center italic">Comparison of empirical vs simulated Nusselt numbers across varied Prandtl ranges.</p>
              </div>
            </section>

            <section id="conclusion" className="pt-12 border-t border-slate-100 space-y-6">
              <h2 className="font-serif text-3xl text-primary">5.0 Conclusion</h2>
              <p>
                The results indicate a 12% improvement in thermal extraction when utilizing non-linear pressure gradients in short-channel architectures. These findings pave the way for more efficient liquid-cooling loops in high-performance computing modules.
              </p>
            </section>
          </div>

          <footer className="mt-20 pt-8 border-t border-slate-100 flex flex-wrap gap-3">
            {["FluidDynamics", "ThermalManagement", "Microfluidics", "Engineering"].map(tag => (
              <span key={tag} className="font-mono text-[10px] font-bold px-4 py-2 bg-slate-100 text-slate-500 rounded-full uppercase tracking-widest hover:bg-primary hover:text-white transition-all cursor-pointer">
                #{tag}
              </span>
            ))}
          </footer>
        </article>
      </div>
    </div>
  );
}
