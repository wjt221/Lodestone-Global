import Link from "next/link";
import { SafePhoto } from "./SafePhoto";
import { leadershipRoster,type Leader } from "@/lib/content";
import { personSlug } from "@/lib/team";
import { Icon } from "@/components/ui/Icon";
export function Portrait({leader,large=false}:{leader:Leader;large?:boolean}){
 const fallback=<div aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-[#e5ebf0] text-[#627b90]"><span className="font-serif text-[clamp(2rem,5vw,4rem)]">{leader.name.split(" ").map(p=>p[0]).slice(0,2).join("")}</span></div>;
 const aspect="aspect-[4/5]";
 return leader.photo?<SafePhoto src={leader.photo} aspect={aspect} sizes={large?"(min-width:1024px) 420px, 70vw":"(min-width:1024px) 25vw, (min-width:640px) 33vw, 45vw"} objectPosition="center top" fallback={fallback} imageClassName="motion-safe:group-hover:scale-[1.025]"/>:<div className={"relative overflow-hidden "+aspect}>{fallback}</div>;
}
export function Leadership(){
 return <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-10 lg:gap-y-14">
 {leadershipRoster().map(({leader,role})=><li key={leader.name}><Link href={"/about/people/"+personSlug(leader.name)} className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"><Portrait leader={leader}/><div className="mt-4 flex items-start justify-between gap-2"><div><h3 className="font-serif text-xl leading-tight text-navy md:text-2xl">{leader.name}</h3>{role.title&&<p className="mt-2 text-sm leading-relaxed text-charcoal/80 md:text-base">{role.title}</p>}</div><span aria-hidden="true" className="text-lg text-navy transition-transform group-hover:translate-x-1"> <Icon name="arrow-right" size={16} className="inline-block" /></span></div><span className="mt-3 inline-block text-sm font-medium text-navy underline decoration-navy/30 underline-offset-4">View profile</span></Link></li>)}</ul>
}
