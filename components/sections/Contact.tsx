import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { personal } from "@/data/personal";
import { isPlaceholder } from "@/lib/utils";

const links = [{ label: "Email", value: personal.email, icon: Mail }, { label: "GitHub", value: personal.github, icon: Github }, { label: "LinkedIn", value: personal.linkedin, icon: Linkedin }];
export function Contact() { return <div><p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-400">08 / Contact</p><div className="mt-10 grid gap-10 md:grid-cols-2"><h2 className="max-w-xl text-4xl font-semibold leading-tight text-white sm:text-6xl">Let&apos;s learn, build, and connect.</h2><div className="border-t border-white/10">{links.filter(({ value }) => !isPlaceholder(value)).map(({ label, value, icon: Icon }) => <a key={label} href={label === "Email" ? `mailto:${value}` : value} className="group flex items-center justify-between border-b border-white/10 py-5 text-zinc-300 transition-colors hover:text-teal-300"><span className="flex items-center gap-3"><Icon size={17} />{value}</span><ArrowUpRight size={17} className="text-zinc-600 group-hover:text-teal-300" /></a>)}</div></div></div>; }
