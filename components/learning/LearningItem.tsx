import type { LearningMilestone } from "@/types";
import { cn } from "@/lib/utils";

export function LearningItem({ item, index }: { item: LearningMilestone; index: number }) {
  return <div className="relative grid gap-3 border-l border-white/10 pb-10 pl-8 sm:grid-cols-[180px_1fr] sm:gap-8"><span className={cn("absolute -left-[5px] top-1 size-[9px] rounded-full border", item.status === "learning" ? "border-teal-300 bg-teal-300 shadow-[0_0_12px_rgba(94,234,212,.5)]" : item.status === "completed" ? "border-blue-300 bg-blue-300" : "border-zinc-600 bg-[#030817]")} /><div><span className="font-mono text-[10px] text-zinc-600">0{index + 1}</span><h3 className="mt-1 text-lg text-zinc-100">{item.title}</h3></div><div><span className={cn("font-mono text-[10px] uppercase tracking-[0.16em]", item.status === "learning" ? "text-teal-300" : item.status === "completed" ? "text-blue-300" : "text-zinc-600")}>{item.status}</span><p className="mt-2 max-w-lg text-sm leading-6 text-zinc-500">{item.description}</p></div></div>;
}
