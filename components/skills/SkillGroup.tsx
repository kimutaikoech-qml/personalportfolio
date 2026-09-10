export function SkillGroup({ category, items, index }: { category: string; items: string[]; index: number }) {
  return <div className="border-t border-white/10 py-6 sm:grid sm:grid-cols-[56px_1fr_2fr] sm:gap-4"><span className="font-mono text-xs text-zinc-600">0{index + 1}</span><h3 className="mt-3 text-sm font-medium text-zinc-200 sm:mt-0">{category}</h3><div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 sm:mt-0">{items.map(item => <span key={item} className="text-sm text-zinc-500 transition-colors hover:text-teal-300">{item}</span>)}</div></div>;
}
