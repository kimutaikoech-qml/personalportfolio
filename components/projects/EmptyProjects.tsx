import { Hammer } from "lucide-react";

export function EmptyProjects() {
  return <div className="grid gap-px bg-blue-200/10 border border-blue-200/10 sm:grid-cols-3">{["Currently building", "Project coming soon", "Project coming soon"].map((label, i) => <div key={i} className="min-h-56 bg-[#071125] p-6"><span className="font-mono text-xs text-zinc-700">0{i + 1}</span><div className="mt-20 flex items-center gap-3 text-zinc-500"><Hammer size={17} /><p>{label}</p></div><div className="mt-5 h-px w-full bg-white/[0.06]"><div className={i === 0 ? "h-px w-1/3 bg-sky-400/60" : ""} /></div></div>)}</div>;
}
