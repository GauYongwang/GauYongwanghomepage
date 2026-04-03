import { Link } from "react-router-dom";
import { Linkedin, GraduationCap, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8 px-6 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        <div className="space-y-6">
          <div className="text-xl font-bold font-serif text-primary">
            Editorial Thermal Engineering
          </div>
          <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
            A curated platform for academic insights, research updates, and editorial reflections in the field of thermodynamics.
          </p>
          <p className="text-xs text-slate-400">
            © 2024 Editorial Thermal Engineering. All rights reserved.
          </p>
        </div>

        <div className="space-y-6">
          <h5 className="font-serif font-bold text-primary">Connect</h5>
          <div className="flex flex-col space-y-3">
            <a href="#" className="flex items-center text-sm text-slate-500 hover:text-primary transition-colors group">
              <Linkedin className="w-4 h-4 mr-2 group-hover:text-accent" />
              LinkedIn
            </a>
            <a href="#" className="flex items-center text-sm text-slate-500 hover:text-primary transition-colors group">
              <GraduationCap className="w-4 h-4 mr-2 group-hover:text-accent" />
              Google Scholar
            </a>
            <a href="#" className="flex items-center text-sm text-slate-500 hover:text-primary transition-colors group">
              <span className="w-4 h-4 mr-2 flex items-center justify-center font-bold text-[10px] border border-slate-400 rounded group-hover:border-accent group-hover:text-accent">ID</span>
              ORCID
            </a>
            <a href="#" className="flex items-center text-sm text-slate-500 hover:text-primary transition-colors group">
              <Mail className="w-4 h-4 mr-2 group-hover:text-accent" />
              Contact
            </a>
          </div>
        </div>

        <div className="space-y-6">
          <h5 className="font-serif font-bold text-primary">Newsletter</h5>
          <p className="text-sm text-slate-500">Receive monthly digests of research and editorial pieces.</p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Email address"
              className="flex-1 bg-white border border-slate-200 rounded-md px-4 py-2 text-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none"
            />
            <button className="bg-primary text-white px-4 py-2 rounded-md text-xs font-mono uppercase tracking-widest hover:bg-primary/90 transition-all">
              Join
            </button>
          </div>
          <div className="flex items-center text-xs text-slate-400 pt-4">
            <MapPin className="w-3 h-3 mr-1" />
            University of Mechanical Sciences • Lab 402
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-slate-400 font-mono">
        <div className="flex gap-6">
          <Link href="#" className="hover:text-primary">Privacy Policy</Link>
          <Link href="#" className="hover:text-primary">Terms of Service</Link>
        </div>
        <div>Designed for precision. Built for research.</div>
      </div>
    </footer>
  );
}
