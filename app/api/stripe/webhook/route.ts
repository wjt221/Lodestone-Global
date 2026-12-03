import Stripe from "stripe";
import { NextResponse } from "next/server";
import { reportOrderMetadata, type ReportOrder } from "@/lib/report-cart";
import { createDownloadToken } from "@/lib/downloadToken";
import { sendReportDownloads } from "@/lib/email";

export const runtime = "nodejs";

function matchesOrder(session: Stripe.Checkout.Session, order: ReportOrder) {
  return session.mode === "payment" && session.payment_status === "paid" && session.currency === "usd" &&
    session.amount_subtotal === order.amountCents && session.total_details?.amount_tax === order.taxCents &&
    session.amount_total === order.amountCents + order.taxCents;
}

export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  const secrets = [process.env.REPORTS_PREVIEW_WEBHOOK_SECRET,process.env.STRIPE_WEBHOOK_SECRET].filter((s): s is string => !!s);
  if (!key || !secrets.length) return NextResponse.json({error:"Webhook not configured."},{status:503});
  const stripe = new Stripe(key);
  const body = await req.text(), signature = req.headers.get("stripe-signature") || "";
  let event: Stripe.Event | undefined;
  for (const secret of secrets) {
    try { event = stripe.webhooks.constructEvent(body,signature,secret); break; }
    catch { /* Try only the other configured signing secret. */ }
  }
  if (!event) return NextResponse.json({error:"Invalid signature."},{status:400});
  if (event.type !== "checkout.session.completed" && event.type !== "checkout.session.async_payment_succeeded") return NextResponse.json({received:true});
  const session = event.data.object as Stripe.Checkout.Session;
  if (session.metadata?.store !== "lodestone-research" || session.payment_status !== "paid") return NextResponse.json({received:true});
  const signedOrder = reportOrderMetadata(session.metadata);
  if (!signedOrder || !matchesOrder(session,signedOrder)) return NextResponse.json({error:"Purchase validation failed."},{status:400});
  if (!event.livemode) return NextResponse.json({received:true,test:true,delivery:"suppressed"});
  if (process.env.VERCEL_ENV !== "production" || process.env.REPORTS_LIVE_CHECKOUT !== "true") return NextResponse.json({error:"Live fulfillment disabled."},{status:503});
  const base = process.env.REPORTS_PUBLIC_ORIGIN;
  if (!base) return NextResponse.json({error:"Delivery configuration missing."},{status:503});
  try {
    const current = await stripe.checkout.sessions.retrieve(session.id);
    const order = reportOrderMetadata(current.metadata);
    const recipient = current.customer_details?.email || current.customer_email;
    if (!order || !recipient || !current.livemode || !matchesOrder(current,order) ||
        JSON.stringify(order.items.map(i=>[i.edition.year,i.amountCents])) !== JSON.stringify(signedOrder.items.map(i=>[i.edition.year,i.amountCents]))) return NextResponse.json({error:"Purchase validation failed."},{status:400});
    if (current.metadata?.fulfilled === "true") return NextResponse.json({received:true,delivered:true});
    if (!order.legacy) {
      // Cross-check the exact products and prices actually purchased in Stripe,
      // not a list of editions supplied by the browser.
      const lines = await stripe.checkout.sessions.listLineItems(current.id,{limit:100,expand:["data.price.product"]});
      const expected = new Map(order.items.map(item=>[item.edition.year,item.amountCents]));
      if (lines.has_more || lines.data.length !== expected.size) return NextResponse.json({error:"Order items do not match."},{status:400});
      for (const line of lines.data) {
        const product = line.price?.product;
        if (!product || typeof product === "string" || ("deleted" in product && product.deleted) ||
            !("metadata" in product) || product.metadata.store !== "lodestone-research" ||
            line.quantity !== 1 || expected.get(product.metadata.report_year) !== line.amount_subtotal) return NextResponse.json({error:"Order items do not match."},{status:400});
        expected.delete(product.metadata.report_year);
      }
      if (expected.size) return NextResponse.json({error:"Order items do not match."},{status:400});
    }
    const downloads = order.items.map(({edition})=>({
      year:edition.year,
      url:base+"/api/download?token="+encodeURIComponent(createDownloadToken(edition.slug,"paid",60*60*24*7,current.created)),
    }));
    await sendReportDownloads(recipient,downloads,"report-"+current.id);
    await stripe.checkout.sessions.update(current.id,{metadata:{fulfilled:"true"}});
    return NextResponse.json({received:true,delivered:true});
  } catch {
    return NextResponse.json({error:"Delivery needs retry."},{status:503});
  }
}
