import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Portrait } from "@/components/Leadership";
import { JsonLd } from "@/components/JsonLd";
import { personJsonLd } from "@/lib/seo";
import { leadership } from "@/lib/content";
import { personSlug } from "@/lib/team";
import { Icon } from "@/components/ui/Icon";
export const dynamicParams=false;
export function generateStaticParams(){return leadership.map(p=>({slug:personSlug(p.name)}));}
function find(slug:string){return leadership.find(p=>personSlug(p.name)===slug);}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const p=find((await params).slug);return p?{title:{absolute:p.name+" | Lodestone"},description:p.bio||p.name+" — "+(p.roles[0]?.title||"Lodestone"),alternates:{canonical:"/about/people/"+personSlug(p.name)},robots:{index:false,follow:false}}:{title:"Profile not found"};}
export default async function PersonPage({params}:{params:Promise<{slug:string}>}){
 const p=find((await params).slug);if(!p)notFound();
 const titles=[...new Set(p.roles.map(r=>r.title).filter(Boolean))];
 return <><JsonLd data={personJsonLd(p)}/><Header/><main id="main" className="bg-white text-[#10243a]"><div className="mx-auto max-w-[1280px] px-6 py-12 md:px-12 md:py-20"><Link href="/about#team" className="mb-10 inline-block text-sm font-medium underline underline-offset-4"><Icon name="arrow-left" size={16} className="inline-block" /> Our people</Link><div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-20"><div className="max-w-[420px]"><Portrait leader={p} large/></div><div className="self-center"><h1 className="text-[clamp(2.8rem,5.5vw,5.5rem)] font-normal leading-[1.04] tracking-[-.05em]">{p.name}</h1>{titles.map(t=><p key={t} className="mt-3 text-xl leading-relaxed text-[#526478]">{t}</p>)}{p.roles.some(r=>r.relationship==="affiliate")&&<p className="mt-4 text-sm text-[#526478]">Affiliated professional</p>}{p.bio&&<div className="mt-9 border-t border-[#c2cfd9] pt-7"><h2 className="text-2xl font-medium">Biography</h2><p className="mt-5 max-w-3xl whitespace-pre-line text-lg leading-relaxed text-[#526478]">{p.bio}</p></div>}<Link href="/about#team" className="mt-10 inline-block border-b border-current pb-2 font-medium">Meet the rest of the team <Icon name="arrow-right" size={16} className="inline-block" /></Link></div></div></div></main><Footer ecosystem/></>
}
