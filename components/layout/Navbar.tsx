"use client";

import { motion } from "framer-motion";
import { Menu, X, ArrowUpRight, FileText } from "lucide-react";
import { useState } from "react";
import { personal } from "@/data/personal";

const links = [
  ["Home", "/"], ["Work", "/#work"], ["Experience", "/#experience"],
  ["About", "/#about"], ["Learning", "/#learning"], ["Contact", "/#contact"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="fixed inset-x-0 top-0 z-50 border-b border-blue-200/[0.08] bg-[#030817]/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8" aria-label="Main navigation">
        <a href="/" className="font-mono text-sm font-semibold text-white"><span className="text-teal-400">&lt;</span>{personal.name}<span className="text-teal-400">/&gt;</span></a>
        <div className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => <a key={label} href={href} className="text-sm text-zinc-400 transition-colors hover:text-white">{label}</a>)}
          <a href="/resume.pdf" className="inline-flex items-center gap-2 border border-white/15 px-3 py-2 text-sm text-zinc-200 transition-colors hover:border-teal-400/60 hover:text-white"><FileText size={15} />Resume<ArrowUpRight size={14} /></a>
        </div>
        <button className="grid size-9 place-items-center text-zinc-200 md:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      </nav>
      {open && <div className="border-t border-blue-200/[0.08] bg-[#030817] px-5 py-4 md:hidden">{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)} className="block border-b border-white/[0.05] py-3 text-sm text-zinc-300">{label}</a>)}<a href="/resume.pdf" className="mt-3 inline-flex items-center gap-2 py-2 text-sm text-teal-300"><FileText size={15} />Resume</a></div>}
    </motion.header>
  );
}
