import { motion } from "motion/react";
import { Download, GraduationCap, FlaskConical, Cpu, Network, Play, FileText, Link as LinkIcon, Quote } from "lucide-react";

export default function Research() {
  const publications = [
    {
      id: "01",
      title: "Enhanced Thermal Conductivity in Carbon Nanotube-Reinforced Polymer Composites: A Molecular Dynamics Study",
      authors: "J. Doe, A. Smith, R. Johnson, and M. Taylor.",
      journal: "International Journal of Heat and Mass Transfer, Vol. 164, 120482 (2023)."
    },
    {
      id: "02",
      title: "Numerical Analysis of Turbulent Convective Heat Transfer in Serpentine Cooling Channels",
      authors: "A. Smith, J. Doe, and K. Wilson.",
      journal: "Journal of Thermal Science and Engineering Applications, 15(4), 041005 (2022)."
    },
    {
      id: "03",
      title: "Sustainable Energy Systems: A Review of Solar-Thermal Integration in Industrial Processes",
      authors: "J. Doe (Solo Author).",
      journal: "Renewable and Sustainable Energy Reviews, Vol. 142, 110821 (2021)."
    }
  ];

  return (
    <div className="pt-32 pb-24 px-6 md:px-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <header className="mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="font-mono text-sm uppercase tracking-widest text-accent font-bold mb-4 block">Academic Portfolio</span>
            <h1 className="text-6xl font-serif font-bold text-primary tracking-tight leading-none mb-6">Investigating Kinetic Energy in High-Entropy Thermal Systems.</h1>
            <p className="text-xl text-slate-600 leading-relaxed font-display">
              Doctoral Researcher specializing in computational fluid dynamics and multi-phase heat transfer at the intersection of material science and sustainable energy.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <a href="#" className="flex items-center gap-3 text-primary font-semibold group transition-all">
              <span className="p-2 bg-slate-100 rounded-full group-hover:bg-primary group-hover:text-white transition-colors">
                <Download className="w-5 h-5" />
              </span>
              Download CV (PDF)
            </a>
            <a href="#" className="flex items-center gap-3 text-primary font-semibold group transition-all">
              <span className="p-2 bg-slate-100 rounded-full group-hover:bg-primary group-hover:text-white transition-colors">
                <GraduationCap className="w-5 h-5" />
              </span>
              Google Scholar Profile
            </a>
          </div>
        </div>
      </header>

      {/* Current Research Bento Grid */}
      <section className="mb-24">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-serif font-bold text-primary italic">Current Research</h2>
          <div className="h-px flex-grow mx-8 bg-slate-200"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-8 group relative bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all flex flex-col justify-between min-h-[400px] overflow-hidden border border-slate-100"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent opacity-5 rounded-full blur-3xl -mr-20 -mt-20 group-hover:opacity-10 transition-opacity"></div>
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 bg-accent text-white rounded-full text-[10px] font-mono font-bold uppercase">Active Phase</span>
                <span className="text-slate-400 text-[10px] font-mono font-bold">EST. COMPLETION: 2025</span>
              </div>
              <h3 className="text-4xl font-serif font-bold text-primary mb-6 leading-tight max-w-xl">
                Phase-Change Dynamics in Micro-Structured Channels for Next-Gen CPU Cooling
              </h3>
              <p className="text-slate-500 text-lg leading-relaxed max-w-2xl font-display">
                Developed a novel numerical framework to simulate boiling phenomena at the micro-scale. This research targets the thermal bottlenecks in 2nm node semiconductor manufacturing using hybrid nano-fluids.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <span className="flex items-center gap-1 text-xs font-mono text-slate-400 font-bold"><FlaskConical className="w-4 h-4" /> CFD Modeling</span>
              <span className="flex items-center gap-1 text-xs font-mono text-slate-400 font-bold"><Cpu className="w-4 h-4" /> Semiconductor Cooling</span>
            </div>
          </motion.div>

          <div className="md:col-span-4 bg-slate-50 p-8 rounded-2xl flex flex-col justify-between border-l-4 border-primary shadow-sm">
            <div>
              <div className="mb-6">
                <span className="px-3 py-1 bg-slate-200 text-slate-500 rounded-full text-[10px] font-mono font-bold uppercase">Field Study</span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-primary mb-4">Industrial Waste Heat Recovery</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-display">
                Optimization of Organic Rankine Cycle (ORC) systems using low-GWP refrigerants for steel manufacturing plants.
              </p>
            </div>
            <div className="mt-6">
              <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "85%" }}
                  className="bg-primary h-full"
                />
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">Progress</span>
                <span className="text-[10px] font-mono font-bold text-primary">85%</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-12 lg:col-span-5 bg-primary p-8 rounded-2xl text-white shadow-xl">
            <div className="flex flex-col h-full justify-between">
              <div>
                <Network className="text-accent mb-4 w-10 h-10" />
                <h3 className="text-2xl font-serif font-semibold mb-3">Multiscale Thermal Networking</h3>
                <p className="text-slate-300 leading-relaxed opacity-90 font-display">
                  Architecting decentralized thermal grids for sustainable smart cities, integrating solar-thermal storage and district heating.
                </p>
              </div>
              <div className="mt-8">
                <button className="text-xs font-mono font-bold border border-white/20 px-4 py-2 rounded hover:bg-white hover:text-primary transition-all uppercase tracking-widest">
                  View Abstract
                </button>
              </div>
            </div>
          </div>

          <div className="md:col-span-12 lg:col-span-7 bg-slate-50 p-8 rounded-2xl flex flex-col md:flex-row gap-8 items-center border border-slate-100">
            <div className="w-full md:w-1/3 rounded-xl overflow-hidden h-40 bg-slate-200">
              <img
                src="https://picsum.photos/seed/thermal/600/400"
                alt="Heat Visualization"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex-1">
              <span className="text-[10px] font-mono font-bold text-accent tracking-widest mb-2 block uppercase">Collaboration</span>
              <h3 className="text-2xl font-serif font-bold text-primary mb-2">Radiative Cooling Materials</h3>
              <p className="text-slate-500 text-sm mb-4 font-display">Investigating passive cooling via metamaterials for sub-ambient building envelopes in arid climates.</p>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-[10px] font-mono text-green-700 font-bold uppercase">Live Simulation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Publications */}
      <section>
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-serif font-bold text-primary italic">Selected Publications</h2>
          <div className="h-px flex-grow mx-8 bg-slate-200"></div>
        </div>
        
        <div className="space-y-2">
          {publications.map((pub) => (
            <motion.div 
              key={pub.id}
              whileHover={{ x: 10 }}
              className="group py-8 px-6 hover:bg-slate-50 rounded-2xl transition-all border border-transparent hover:border-slate-100"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-1">
                  <span className="text-2xl font-serif text-slate-200 italic group-hover:text-accent transition-colors">{pub.id}</span>
                </div>
                <div className="md:col-span-8">
                  <h4 className="text-xl font-serif font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                    "{pub.title}"
                  </h4>
                  <p className="font-display text-slate-600 mb-3">
                    <span className="font-bold text-primary">J. Doe</span>, {pub.authors.replace("J. Doe, ", "")}
                  </p>
                  <p className="text-sm italic text-slate-400 font-serif">
                    {pub.journal}
                  </p>
                </div>
                <div className="md:col-span-3 flex md:justify-end gap-3 self-center">
                  <button className="p-2 rounded-full hover:bg-white shadow-sm transition-all text-slate-400 hover:text-primary">
                    <FileText className="w-5 h-5" />
                  </button>
                  <button className="p-2 rounded-full hover:bg-white shadow-sm transition-all text-slate-400 hover:text-primary">
                    <LinkIcon className="w-5 h-5" />
                  </button>
                  <button className="px-4 py-1 border border-slate-200 rounded text-[10px] font-mono font-bold uppercase tracking-tighter hover:bg-primary hover:text-white transition-all flex items-center">
                    Cite
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <button className="px-8 py-3 border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-white transition-all font-mono text-xs tracking-widest uppercase">
            View All Publications (24)
          </button>
        </div>
      </section>
    </div>
  );
}
