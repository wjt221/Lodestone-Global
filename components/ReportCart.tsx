"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { businessForPath } from "@/lib/businesses";
import { getEditionBySlug, type ReportEdition } from "@/lib/reports";
import { formatReportMoney, reportCartTotals, REPORT_TAX_RATE } from "@/lib/report-cart";

const CART_KEY = "lodestone-report-cart-v1";
const PENDING_KEY = "lodestone-report-checkout-v1";
type CartContextValue = {
  slugs: string[];
  add: (slug: string) => void;
  remove: (slug: string) => void;
  open: () => void;
  notice: string;
  /** False until the saved cart has been read on the client; avoids a 0 -> N flash. */
  hydrated: boolean;
};
const CartContext = createContext<CartContextValue | null>(null);

function readCart(): string[] | null {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    return [...new Set(raw.filter((value): value is string => typeof value === "string" && !!getEditionBySlug(value)))];
  } catch { return null; }
}
function readPending(): string | null {
  try { return localStorage.getItem(PENDING_KEY); } catch { return null; }
}

export function useReportCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("ReportCartProvider is required");
  return cart;
}

function CartIcon() {
  return <Icon name="cart" size={20} />;
}

/**
 * Shown only where buying research makes sense: always on /research, and on
 * other Lodestone Global pages only once the visitor has something in the
 * cart. Never on E3, Capital, Family Advisors or shared pages. The count is
 * rendered only after the saved cart has been read, so it never changes
 * during hydration.
 */
export function ReportCartTrigger() {
  const {slugs,open,hydrated} = useReportCart();
  const pathname = usePathname() || "/";
  const onResearch = pathname === "/research" || pathname.startsWith("/research/");
  const onGlobal = businessForPath(pathname) === "global";
  if (!onResearch && !(onGlobal && hydrated && slugs.length > 0)) return null;
  const label = hydrated ? `Report cart, ${slugs.length} ${slugs.length === 1 ? "item" : "items"}` : "Report cart";
  return <button type="button" onClick={open} aria-label={label} className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap px-2 text-sm font-medium hover:underline">
    <CartIcon/><span className="hidden sm:inline">Reports</span>
    <span aria-hidden="true" className={`flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[11px] text-ink transition-opacity ${hydrated ? "opacity-100" : "opacity-0"}`}>{hydrated ? slugs.length : 0}</span>
  </button>;
}

export function ReportCartNotice() {
  const {notice} = useReportCart();
  return notice ? <p role="status" className="mb-6 border border-[#b7c7d5] bg-white px-4 py-3 text-sm leading-relaxed text-[#10243a]">{notice}</p> : null;
}

export function ReportCartProvider({children}:{children:ReactNode}) {
  const [slugs,setSlugs] = useState<string[]>([]);
  const slugsRef = useRef<string[]>([]);
  const [isOpen,setOpen] = useState(false);
  const [loading,setLoading] = useState(false);
  const busy = useRef(false);
  const checking = useRef(false);
  const [notice,setNotice] = useState("");
  const [hydrated,setHydrated] = useState(false);
  const [error,setError] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);

  function updateCart(update: (current: string[])=>string[]) {
    const next = update(readCart() ?? slugsRef.current);
    slugsRef.current = next;
    setSlugs(next);
    try { localStorage.setItem(CART_KEY,JSON.stringify(next)); } catch { /* cart remains available for this visit */ }
  }
  function add(slug: string) {
    if (!getEditionBySlug(slug)) return;
    updateCart(current=>current.includes(slug)?current:[...current,slug]);
    setError("");
    setOpen(true);
  }
  function remove(slug: string) { updateCart(current=>current.filter(value=>value!==slug)); }

  useEffect(()=>{
    function sync() { const current=readCart(); if(current){slugsRef.current=current;setSlugs(current);} }
    sync();
    setHydrated(true);
    async function checkPayment(sessionId: string, returning = false) {
      if (checking.current) return;
      checking.current = true;
      try {
        const res = await fetch("/api/checkout/status",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({sessionId}),cache:"no-store"});
        const data = await res.json();
        if (!res.ok) { if(returning) setNotice("We could not confirm this payment yet. Your cart is saved; check your email for confirmation."); return; }
        if (data.status === "paid") {
          const purchased = Array.isArray(data.purchasedSlugs) ? data.purchasedSlugs as string[] : [];
          updateCart(current=>current.filter(slug=>!purchased.includes(slug)));
          try { if (readPending()===sessionId) localStorage.removeItem(PENDING_KEY); } catch {}
          setNotice("Payment confirmed. Your report download links will be sent to the email address used at checkout.");
          setOpen(false);
        } else if (data.status === "pending") {
          setNotice("Your payment is processing. Your report links will be emailed after payment is confirmed. Please do not pay again.");
        } else if (data.status === "expired") {
          try { if (readPending()===sessionId) localStorage.removeItem(PENDING_KEY); } catch {}
          if(returning) setNotice("This checkout has expired. Your selected reports are still in your cart.");
        } else if(returning) {
          setNotice("Payment has not been confirmed. Your selected reports remain in your cart.");
        }
      } catch { if(returning) setNotice("We could not confirm this payment yet. Please check your email for confirmation."); }
      finally { checking.current=false; }
    }
    const params=new URLSearchParams(window.location.search);
    const returned=params.get("purchase");
    const returnedSession=params.get("session_id");
    if (window.location.pathname==="/research" && returned==="success" && returnedSession) {
      void checkPayment(returnedSession,true);
      params.delete("purchase"); params.delete("session_id");
      window.history.replaceState(window.history.state,"",window.location.pathname+(params.size?"?"+params.toString():"")+window.location.hash);
    } else if (window.location.pathname==="/research" && returned==="cancelled") {
      setNotice("Checkout canceled. Your reports are still in your cart.");
      setOpen(true);
      params.delete("purchase"); params.delete("session_id");
      window.history.replaceState(window.history.state,"",window.location.pathname+(params.size?"?"+params.toString():"")+window.location.hash);
    } else {
      const pending=readPending(); if(pending) void checkPayment(pending);
    }
    function onStorage(event: StorageEvent) { if(event.key===CART_KEY || event.key===null) sync(); }
    function onFocus() { sync(); const pending=readPending(); if(pending) void checkPayment(pending); }
    window.addEventListener("storage",onStorage);
    window.addEventListener("focus",onFocus);
    return ()=>{window.removeEventListener("storage",onStorage);window.removeEventListener("focus",onFocus);};
  },[]);

  useEffect(()=>{
    const dialog=dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    else if(!isOpen && dialog.open) dialog.close();
  },[isOpen]);

  const items = slugs.map(getEditionBySlug).filter((item):item is ReportEdition=>!!item);
  const totals = reportCartTotals(items);
  async function checkout() {
    if (busy.current || !items.length) return;
    busy.current=true;
    setLoading(true);setError("");
    // A separate tab keeps the shop itself available. The popup is created
    // synchronously from the user's click; blocked popups fall back to same-tab.
    const checkoutTab=window.open("about:blank","_blank");
    if (checkoutTab) {
      checkoutTab.opener=null;
      try { checkoutTab.document.title="Opening secure checkout"; checkoutTab.document.body.textContent="Opening secure Stripe checkout…"; } catch {}
    }
    try {
      const res=await fetch("/api/checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({slugs:items.map(item=>item.slug)})});
      const data=await res.json();
      if(!res.ok || typeof data.url!=="string") throw new Error(data.error || "Checkout is temporarily unavailable. Please try again.");
      const destination=new URL(data.url);
      if(destination.protocol!=="https:" || destination.hostname!=="checkout.stripe.com") throw new Error("Secure checkout is temporarily unavailable.");
      if (checkoutTab?.closed) throw new Error("The checkout tab was closed. Your reports are still in your cart.");
      try { if(typeof data.sessionId==="string") localStorage.setItem(PENDING_KEY,data.sessionId); } catch {}
      if(checkoutTab) {
        checkoutTab.location.replace(destination.href);
        setNotice("Secure checkout opened in a new tab. Your cart remains here until payment is confirmed.");
        setOpen(false);
      } else window.location.assign(destination.href);
    } catch (e) {
      if(checkoutTab && !checkoutTab.closed) checkoutTab.close();
      setError(e instanceof Error ? e.message : "Checkout is temporarily unavailable. Please try again.");
    } finally { busy.current=false;setLoading(false); }
  }
  return <CartContext.Provider value={{slugs,add,remove,open:()=>{setError("");setOpen(true);},notice,hydrated}}>
    {children}
    <dialog ref={dialogRef} aria-labelledby="report-cart-heading" onClose={()=>setOpen(false)} onClick={event=>{
      if(event.target===event.currentTarget){const bounds=event.currentTarget.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)setOpen(false);}
    }} className="fixed inset-y-0 left-auto right-0 m-0 h-[100dvh] max-h-none w-full max-w-[490px] overflow-hidden border-0 bg-white p-0 text-[#10243a] shadow-2xl backdrop:bg-[#07192b]/55">
      <div className="flex h-full flex-col">
        <div className="flex items-start justify-between gap-4 border-b border-[#d5dde5] px-6 py-6 sm:px-8"><div><p className="text-sm text-[#526478]">Lodestone compensation research</p><h2 id="report-cart-heading" className="mt-1 text-3xl font-medium tracking-tight">Your cart <span className="text-xl font-normal text-[#526478]">({items.length})</span></h2></div><button type="button" aria-label="Close cart" onClick={()=>setOpen(false)} className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#c5d1dc] hover:bg-[#e8eff5]"><Icon name="close" size={20}/></button></div>
        {items.length===0 ? <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center"><CartIcon/><h3 className="text-2xl font-medium">Your cart is empty.</h3><p className="max-w-xs text-[#526478]">Select a report edition to get started.</p><Link href="/research#editions" onClick={()=>setOpen(false)} className="inline-flex min-h-12 items-center gap-3 bg-ink px-6 font-medium text-white">Browse reports <Icon name="arrow-right"/></Link></div> : <>
          <div className="min-h-0 flex-1 overflow-y-auto px-6 sm:px-8">
            <ul className="divide-y divide-[#d5dde5]">{items.map(item=><li key={item.slug} className="flex items-start gap-4 py-5">
              <div className="flex h-16 w-20 shrink-0 items-center justify-center bg-[#e8eff5] p-1"><Image src={item.coverImage.url} alt="" width={item.coverImage.width} height={item.coverImage.height} className="max-h-full w-full object-contain"/></div>
              <div className="min-w-0 flex-1"><p className="text-lg font-medium leading-tight">{item.year} survey</p><p className="mt-1 text-xs text-[#526478]">Digital PDF · Single-user license</p><button disabled={loading} onClick={()=>remove(item.slug)} className="mt-2 min-h-8 text-sm text-[#526478] underline underline-offset-4 hover:text-[#10243a]" aria-label={`Remove ${item.year} report`}>Remove</button></div>
              <span className="shrink-0 font-medium">{formatReportMoney(item.amountCents)}</span>
            </li>)}</ul>
          </div>
          <div className="border-t border-[#d5dde5] bg-[#f4f7fa] px-6 py-5 sm:px-8">
            <dl className="space-y-2 text-sm"><div className="flex justify-between"><dt>Subtotal</dt><dd>{formatReportMoney(totals.subtotal)}</dd></div><div className="flex justify-between"><dt>Sales tax ({REPORT_TAX_RATE}%)</dt><dd>{formatReportMoney(totals.tax)}</dd></div><div className="mt-2 flex justify-between border-t border-[#c5d1dc] pt-3 text-lg font-semibold"><dt>Estimated total</dt><dd>{formatReportMoney(totals.total)}</dd></div></dl>
            {error&&<p role="alert" className="mt-3 text-sm leading-relaxed text-[#97332b]">{error}</p>}
            <button type="button" disabled={loading} onClick={checkout} className="mt-5 flex min-h-[52px] w-full items-center justify-between bg-[#10243a] px-5 py-3 font-medium text-white hover:bg-[#42617a] disabled:opacity-60">{loading?"Opening checkout…":"Proceed to secure checkout"}<Icon name="arrow-right"/></button>
            <p className="mt-3 text-xs leading-relaxed text-[#526478]">Payments are handled by Stripe. Secure PDF download links are emailed after payment is confirmed.</p>
            <button type="button" onClick={()=>setOpen(false)} className="mt-2 min-h-10 w-full text-sm font-medium underline underline-offset-4">Continue shopping</button>
          </div>
        </>}
      </div>
    </dialog>
  </CartContext.Provider>;
}
