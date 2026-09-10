import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { personal } from "@/data/personal";
import { isPlaceholder } from "@/lib/utils";

const items = [{ label: "GitHub", value: personal.github, icon: Github }, { label: "LinkedIn", value: personal.linkedin, icon: Linkedin }, { label: "Email", value: personal.email, icon: Mail }];

export function Footer() {
  return <footer className="border-t border-white/[0.07] px-5 py-8"><div className="mx-auto flex max-w-7xl flex-col gap-5 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between"><p>{personal.name} · {new Date().getFullYear()}</p><div className="flex items-center gap-5">{items.filter(({ value }) => !isPlaceholder(value)).map(({ label, value, icon: Icon }) => <a key={label} href={value} aria-label={label} className="transition-colors hover:text-teal-300"><Icon size={17} /></a>)}<a href="#home" aria-label="Back to top" className="transition-colors hover:text-white"><ArrowUp size={17} /></a></div></div></footer>;
}
