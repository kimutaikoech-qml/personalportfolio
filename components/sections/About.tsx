import Image from "next/image";
import { personal } from "@/data/personal";

export function About() {
  return <div className="grid gap-12 md:grid-cols-[minmax(220px,1fr)_2fr] md:gap-16">
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-400">A brief introduction</p>
      <div className="relative mt-8 w-full max-w-[280px]">
        <div className="absolute -inset-2 rounded-full border border-sky-400/20" />
        <div className="absolute inset-3 rounded-full bg-blue-500/15 blur-2xl" />
        <Image
          src={personal.profileImage}
          alt={`${personal.name} profile portrait`}
          width={520}
          height={520}
          sizes="(max-width: 768px) 240px, 280px"
          className="relative aspect-square w-full rounded-full border border-sky-300/25 object-cover"
        />
        <div className="absolute bottom-4 right-2 size-3 rounded-full border-2 border-[#071125] bg-sky-400 shadow-[0_0_14px_rgba(56,189,248,.8)]" />
      </div>
      <p className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">{personal.name}</p>
    </div>
    <div><p className="max-w-3xl text-2xl leading-relaxed text-zinc-200 sm:text-3xl">{personal.about}</p><p className="mt-8 max-w-xl leading-7 text-zinc-500">This space will evolve alongside the work: a clear record of what I&apos;m learning, building, and understanding more deeply.</p></div>
  </div>;
}
