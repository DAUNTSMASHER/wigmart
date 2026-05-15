import { NextResponse } from "next/server";
import { createPipraPayCharge } from "@/lib/piprapay";
import { getAdminApp } from "@/lib/firebaseAdminServer";
import { FieldValue } from "firebase-admin/firestore";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { amount, full_name, email_mobile, metadata, buyerId, items, shippingAddress } = body;

    // 1. Create Order via Admin SDK (bypasses security rules)
    let orderId = "";
    try {
      const adminApp = getAdminApp();
      const db = adminApp.firestore();
      
      const orderRef = await db.collection("orders").add({
        buyerId,
        buyerName: full_name,
        items,
        totalAmount: parseFloat(amount),
        shippingAddress,
        paymentMethod: "piprapay",
        status: "pending_verification",
        createdAt: FieldValue.serverTimestamp(),
      });
      orderId = orderRef.id;
      console.log("[CreateCharge] Order created:", orderId);
    } catch (dbError: any) {
      console.error("[CreateCharge] Firestore Error:", dbError.message);
      return NextResponse.json({ error: `Database Error: ${dbError.message}` }, { status: 500 });
    }

    const protocol = req.headers.get("x-forwarded-proto") || "http";
    const host = req.headers.get("host");
    const baseUrl = `${protocol}://${host}`;

    const chargeData = {
      full_name,
      email_mobile,
      amount: amount.toString(),
      metadata: { ...metadata, orderId },
      redirect_url: `${baseUrl}/api/payments/verify`, 
      cancel_url: `${baseUrl}/checkout`,
      webhook_url: `${baseUrl}/api/payments/webhook`,
      currency: "BDT",
      return_type: "GET" as const,
    };

    const result = await createPipraPayCharge(chargeData);

    if (result.status) {
      return NextResponse.json({ url: result.pp_url });
    } else {
      return NextResponse.json({ error: result.message || "Failed to create charge" }, { status: 400 });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
