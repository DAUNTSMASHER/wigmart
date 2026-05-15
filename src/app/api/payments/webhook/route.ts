import { NextResponse } from "next/server";
import { getAdminApp } from "@/lib/firebaseAdminServer";
import { FieldValue } from "firebase-admin/firestore";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const apiKey = req.headers.get("MHS-PIPRAPAY-API-KEY") || req.headers.get("mhs-piprapay-api-key");

    console.log("[PipraPay Webhook] Received payload:", JSON.stringify(body, null, 2));

    // Security check (if API Key is configured)
    if (process.env.PIPRAPAY_API_KEY && apiKey !== process.env.PIPRAPAY_API_KEY) {
      console.warn("[PipraPay Webhook] Unauthorized API Key:", apiKey);
      // We return 200 to prevent retry loops if the key is just misconfigured but we want to acknowledge receipt
      return NextResponse.json({ status: false, message: "Unauthorized" }, { status: 200 });
    }

    if (body.status === "completed" || body.status === "success") {
      const orderId = body.metadata?.orderId || body.metadata?.invoice_id;
      if (orderId) {
        console.log("[PipraPay Webhook] Updating order status for:", orderId);
        const adminApp = getAdminApp();
        const db = adminApp.firestore();
        await db.collection("orders").doc(orderId).update({
          status: "awaiting_shipment",
          paymentVerifiedAt: FieldValue.serverTimestamp(),
          pipraPayId: body.pp_id || body.pp_id
        });
      } else {
        console.warn("[PipraPay Webhook] No orderId/invoice_id found in metadata");
      }
    }

    return NextResponse.json({ status: true, message: "Webhook processed" });
  } catch (error: any) {
    console.error("[PipraPay Webhook] Error:", error.message);
    return NextResponse.json({ status: false, message: error.message }, { status: 200 });
  }
}
