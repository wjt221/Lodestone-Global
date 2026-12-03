import Stripe from "stripe";
import { NextResponse } from "next/server";
import { reportOrderMetadata } from "@/lib/report-cart";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const response = (data: unknown, status = 200) => NextResponse.json(data, {status, headers:{"Cache-Control":"no-store"}});

// The return page can check payment status to update the browser cart. It
// never provides download links or triggers delivery; only the signed webhook does.
export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return response({error:"Checkout unavailable."},503);
  let id: unknown;
  try { id = (await req.json())?.sessionId; } catch { return response({error:"Invalid request."},400); }
  if (typeof id !== "string" || id.length > 200 || !/^cs_(live|test)_[A-Za-z0-9]+$/.test(id)) return response({error:"Invalid session."},400);
  try {
    const stripe = new Stripe(key);
    const session = await stripe.checkout.sessions.retrieve(id);
    const order = reportOrderMetadata(session.metadata);
    if (!order || session.mode !== "payment") return response({error:"Unknown report order."},404);
    const paid = session.payment_status === "paid" && session.currency === "usd" &&
      session.amount_subtotal === order.amountCents && session.total_details?.amount_tax === order.taxCents &&
      session.amount_total === order.amountCents + order.taxCents;
    return response({status:paid ? "paid" : session.status === "expired" ? "expired" : session.status === "complete" ? "pending" : "open",
      purchasedSlugs:paid ? order.items.map(item=>item.edition.slug) : []});
  } catch { return response({error:"Could not verify checkout status."},503); }
}
