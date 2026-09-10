import { Hero } from "@/components/hero/Hero";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { CurrentFocus } from "@/components/sections/CurrentFocus";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Skills } from "@/components/skills/Skills";
import { LearningJourney } from "@/components/learning/LearningJourney";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return <main><Hero /><CurrentFocus />
    <section id="work" className="section-shell"><ScrollReveal><SectionHeading number="02" eyebrow="Selected work" title="Proof through practice." description="Projects will appear here as I build and publish them." /><ProjectGrid /></ScrollReveal></section>
    <section id="skills" className="border-y border-blue-200/[0.08] bg-[#071125]"><div className="section-shell"><ScrollReveal><SectionHeading number="03" eyebrow="Skills" title="Tools for the journey." description="Technologies I am learning and working with." /><Skills /></ScrollReveal></div></section>
    <section id="learning" className="section-shell"><ScrollReveal><SectionHeading number="04" eyebrow="Learning journey" title="A path, not a finish line." description="A transparent view of the areas I am studying now and where I plan to go next." /><div className="max-w-4xl md:ml-auto"><LearningJourney /></div></ScrollReveal></section>
    <section id="experience" className="section-shell"><ScrollReveal><SectionHeading number="05" eyebrow="Experience" title="Growing into the work." /><ExperienceTimeline /></ScrollReveal></section>
    <section id="about" className="border-y border-blue-200/[0.08] bg-[#071125]"><div className="section-shell"><ScrollReveal><About /></ScrollReveal></div></section>
    <section id="contact" className="section-shell py-32 sm:py-40"><ScrollReveal><Contact /></ScrollReveal></section>
  </main>;
}
