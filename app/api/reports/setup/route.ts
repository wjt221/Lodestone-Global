import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { head } from "@vercel/blob";
import { createDownloadToken } from "@/lib/downloadToken";
import { GET as downloadReport } from "@/app/api/download/route";
import { reportEditions } from "@/lib/reports";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Temporary, operator-only setup check. Never expose secret values or files.
// No Stripe charge, checkout session, report download or arbitrary recipient.
export async function POST(req: Request) {
  const token = process.env.REPORTS_SETUP_TOKEN;
  const supplied = req.headers.get("authorization") || "";
  const expected = token ? "Bearer " + token : "";
  const a = Buffer.from(supplied), b = Buffer.from(expected);
  if (!token || a.length !== b.length || !timingSafeEqual(a,b)) {
    return NextResponse.json({error:"Not found"},{status:404});
  }
  const result: Record<string,unknown> = {
    resendConfigured: !!process.env.RESEND_API_KEY,
    privateStorageConfigured: !!(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN),
    signingConfigured: !!process.env.DOWNLOAD_SIGNING_SECRET,
    previewWebhookConfigured: !!process.env.REPORTS_PREVIEW_WEBHOOK_SECRET,
    stripeLiveKeyConfigured: !!process.env.STRIPE_SECRET_KEY?.startsWith("sk_live_"),
    publicOriginConfigured: !!process.env.REPORTS_PUBLIC_ORIGIN,
    liveCheckoutEnabled: process.env.REPORTS_LIVE_CHECKOUT === "true",
  };
  if(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN){
    result.availableReports = (await Promise.all(reportEditions.map(async edition => {
      try{await head(edition.fileKey);return edition.year;}catch{return null;}
    }))).filter(Boolean);
    try {
      const token = createDownloadToken(reportEditions[0].slug, "paid", 300);
      const response = await downloadReport(new Request("https://preview.lodestoneglobal.com/api/download?token=" + encodeURIComponent(token)));
      const reader = response.body?.getReader();
      const first = reader ? await reader.read() : undefined;
      result.signedPdfDownload = response.ok && response.headers.get("content-type") === "application/pdf" && !!first?.value && Buffer.from(first.value.subarray(0,5)).toString() === "%PDF-";
      await reader?.cancel();
    } catch { result.signedPdfDownload = false; }
  }
  const key=process.env.RESEND_API_KEY;
  if(key){
    const resend=new Resend(key);
    try{
      const response=await resend.domains.list();
      result.senderDomains=response.error?{status:"not-readable",error:response.error.name}:response.data?.data.map(d=>({name:d.name,status:d.status}));
    }catch{result.senderDomains={status:"not-readable"};}
    const request=await req.json().catch(()=>({}));
    if(request.action==="send-test"){
      try{
        const response=await resend.emails.send({
          from:process.env.REPORTS_FROM || "Lodestone Global <reports@lodestoneglobal.com>",
          to:"william@lodestoneglobal.com",
          subject:"Lodestone report delivery setup test",
          text:"This is a test of the automated Lodestone report delivery email. No payment was made and no report was released."
        },{idempotencyKey:"lodestone-report-setup-test-20261203"});
        result.emailTest=response.error?{accepted:false,error:response.error.name,message:response.error.message}:{accepted:true};
      }catch{result.emailTest={accepted:false,error:"send_request_failed"};}
    }
  }
  return NextResponse.json(result,{headers:{"Cache-Control":"no-store"}});
}
