import Stripe from "stripe";
import { head } from "@vercel/blob";
import { NextResponse } from "next/server";
import { getEditionBySlug } from "@/lib/reports";

export const runtime = "nodejs";
export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  const live = process.env.VERCEL_ENV === "production" && process.env.REPORTS_LIVE_CHECKOUT === "true";
  let slug: string;
  try { const body=await req.json(); slug=typeof body.slug==="string"?body.slug:""; }
  catch {return NextResponse.json({error:"Invalid request."},{status:400});}
  const edition=getEditionBySlug(slug);
  if(!edition) return NextResponse.json({error:"Unknown report."},{status:404});
  // Public staging must sell real products, not open a test payment form.
  // While native fulfillment is gated, send buyers to the verified existing
  // Wix product page. Never use this bridge after the primary domain moves.
  if (!live && process.env.VERCEL_ENV === "production" &&
      process.env.REPORTS_PUBLIC_ORIGIN === "https://preview.lodestoneglobal.com") {
    return NextResponse.json({url:edition.purchaseUrl,provider:"existing-store"});
  }
  if (!key || (!live && !key.startsWith("sk_test_")) || (live && !key.startsWith("sk_live_"))) {
    return NextResponse.json({error:"Secure checkout is not configured for this environment."},{status:503});
  }
  const base=live?process.env.REPORTS_PUBLIC_ORIGIN:process.env.VERCEL_URL?"https://"+process.env.VERCEL_URL:process.env.REPORTS_TEST_ORIGIN;
  if(!base || !/^https:\/\/[^/]+$/.test(base)) return NextResponse.json({error:"Checkout return address is not configured."},{status:503});
  try {
    if(live){
      if(!process.env.STRIPE_WEBHOOK_SECRET || !process.env.RESEND_API_KEY || !process.env.BLOB_READ_WRITE_TOKEN || !process.env.DOWNLOAD_SIGNING_SECRET) throw new Error("Fulfillment configuration missing");
      await head(edition.fileKey);
    }
    const stripe=new Stripe(key);
    // Explicitly configured exclusive manual tax rate; never silently fall back to zero.
    const rateId=process.env.REPORTS_STRIPE_TAX_RATE_ID;
    if(!rateId) throw new Error("Report tax rate is missing");
    const rate=await stripe.taxRates.retrieve(rateId);
    if(!rate.active || rate.inclusive || rate.percentage!==8.875 || rate.livemode!==live) throw new Error("Report tax rate is invalid");
    const taxCents=Math.round(edition.amountCents*8875/100000);
    const session=await stripe.checkout.sessions.create({
      mode:"payment",customer_creation:"always",billing_address_collection:"required",
      line_items:[{quantity:1,tax_rates:[rateId],price_data:{currency:"usd",unit_amount:edition.amountCents,product_data:{name:edition.year+" Private Company Board Compensation Survey"}}}],
      success_url:base+"/research?purchase=success&session_id={CHECKOUT_SESSION_ID}",
      cancel_url:base+"/research?purchase=cancelled",
      metadata:{slug:edition.slug,store:"lodestone-research",amountCents:String(edition.amountCents),taxCents:String(taxCents)},
    });
    if(!session.url) throw new Error("No checkout URL");
    return NextResponse.json({url:session.url});
  }catch{return NextResponse.json({error:"Secure checkout is currently unavailable. Please contact Lodestone for assistance."},{status:503});}
}
