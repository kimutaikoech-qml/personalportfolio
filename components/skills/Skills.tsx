import { skills } from "@/data/skills";
import { SkillGroup } from "./SkillGroup";

export function Skills() { return <div>{skills.map((group, index) => <SkillGroup key={group.category} {...group} index={index} />)}<div className="border-t border-white/10" /></div>; }
