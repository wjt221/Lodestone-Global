"use client";
import { useReportCart } from "@/components/ReportCart";

export function BuyReportButton({slug,className="btn-primary",label="Add to cart"}:{
  slug:string; className?:string; label?:string;
}) {
  const {slugs,add,open}=useReportCart();
  const selected=slugs.includes(slug);
  return <button type="button" onClick={()=>selected?open():add(slug)} className={className} aria-label={selected?"View report cart":label}>{selected?"In cart · View cart":label} <span aria-hidden="true">{selected?"✓":"+"}</span></button>;
}
