import { learning } from "@/data/learning";
import { LearningItem } from "./LearningItem";

export function LearningJourney() { return <div>{learning.map((item, index) => <LearningItem key={item.title} item={item} index={index} />)}</div>; }
