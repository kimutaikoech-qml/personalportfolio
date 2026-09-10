"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowDown, Github, Mail } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { TextReveal } from "@/components/animations/TextReveal";
import { personal } from "@/data/personal";
import { isPlaceholder } from "@/lib/utils";

const Globe = dynamic(() => import("./Globe"), { ssr: false });

export function Hero() {
  return <section id="home" className="relative flex min-h-[92svh] items-center overflow-hidden border-b border-white/[0.07] pt-16">
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
    <div className="absolute inset-y-0 right-[-34%] w-[115%] opacity-60 sm:right-[-22%] sm:w-[88%] lg:right-[-10%] lg:w-[68%]"><Globe /></div>
    <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-28 lg:px-8">
      <FadeIn>
        <div className="mb-7 flex items-center gap-4">
          <div className="relative shrink-0">
            <div className="absolute -inset-1 rounded-full border border-sky-400/35" />
            <Image src={personal.profileImage} alt={`${personal.name} profile portrait`} width={144} height={144} priority className="relative size-28 rounded-full border border-sky-300/30 object-cover shadow-[0_0_34px_rgba(37,99,235,.34)] sm:size-36" />
            <span className="absolute bottom-1 right-0 size-2.5 rounded-full border-2 border-[#030817] bg-sky-400" />
          </div>
          <p className="flex min-w-0 items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-teal-300 sm:text-xs sm:tracking-[0.24em]"><span className="hidden h-px w-8 bg-teal-400 sm:block" />Committing into the abyss · Learning deliberately</p>
        </div>
      </FadeIn>
      <TextReveal text={personal.name} className="max-w-5xl break-words text-4xl font-semibold leading-[0.98] text-white sm:text-7xl lg:text-8xl" />
      <FadeIn delay={0.25}><p className="mt-6 max-w-full text-lg font-medium text-zinc-200 sm:text-2xl">{personal.role}</p><p className="mt-5 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">{personal.description}</p></FadeIn>
      <FadeIn delay={0.4} className="mt-9 flex flex-wrap gap-3"><a href="#focus" className="inline-flex items-center gap-2 bg-teal-300 px-5 py-3 text-sm font-semibold text-[#07110f] transition-colors hover:bg-teal-200">Explore <ArrowDown size={16} /></a>{!isPlaceholder(personal.github) && <a href={personal.github} className="inline-flex items-center gap-2 border border-white/15 bg-black/20 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-white/35"><Github size={16} />GitHub</a>}<a href="#contact" className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-zinc-300 transition-colors hover:text-white"><Mail size={16} />Contact</a></FadeIn>
    </div>
    <p className="absolute bottom-7 right-6 hidden font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600 sm:block">Scroll to explore · 01</p>
  </section>;
}
