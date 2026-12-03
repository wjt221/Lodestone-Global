import { notFound, permanentRedirect } from "next/navigation";
import { getEditionBySlug, reportEditions } from "@/lib/reports";

// Preserve existing external links without maintaining unnecessary archive pages.
export function generateStaticParams() {
  return reportEditions.map(e=>({slug:e.slug}));
}
export const dynamicParams = false;
export default async function ReportEditionPage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const edition=getEditionBySlug(slug);
  if(!edition) notFound();
  permanentRedirect(edition.slug===reportEditions[0].slug ? "/research" : "/research#"+edition.slug);
}
