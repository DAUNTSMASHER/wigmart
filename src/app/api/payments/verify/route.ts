import { NextResponse } from "next/server";
import { verifyPipraPayPayment } from "@/lib/piprapay";
import { getAdminApp } from "@/lib/firebaseAdminServer";
import { FieldValue } from "firebase-admin/firestore";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const pp_id = searchParams.get("pp_id") || searchParams.get("invoice_id");

    if (!pp_id) {
      return NextResponse.redirect(new URL("/checkout?error=missing_id", req.url));
    }

    const result = await verifyPipraPayPayment(pp_id);

    if (result.status === "completed" || result.status === "success") {
      const orderId = result.metadata?.orderId;
      if (orderId) {
        const adminApp = getAdminApp();
        const db = adminApp.firestore();
        await db.collection("orders").doc(orderId).update({
          status: "awaiting_shipment",
          paymentVerifiedAt: FieldValue.serverTimestamp(),
          pipraPayId: pp_id
        });
      }
      
      return NextResponse.redirect(new URL(`/dashboard/orders?success=true&id=${orderId}`, req.url));
    } else {
      return NextResponse.redirect(new URL(`/checkout?error=payment_failed&status=${result.status}`, req.url));
    }
  } catch (error: any) {
    console.error("Verification Error:", error);
    return NextResponse.redirect(new URL("/checkout?error=internal_error", req.url));
  }
}
