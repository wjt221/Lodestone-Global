"use client";
import { useReportCart } from "@/components/ReportCart";
import { Icon } from "@/components/ui/Icon";

/** Adds an edition to the cart, or opens the cart if it is already there. */
export function BuyReportButton({slug,className="",label="Add to cart"}:{
  slug:string; className?:string; label?:string;
}) {
  const {slugs,add,open,hydrated}=useReportCart();
  const selected=hydrated && slugs.includes(slug);
  return <button type="button" onClick={()=>selected?open():add(slug)} className={className}>
    <span>{selected?"In cart · View cart":label}</span>
    <Icon name={selected?"check":"plus"} size={17}/>
  </button>;
}
