import axios from "axios";

const PIPRAPAY_API_KEY = process.env.PIPRAPAY_API_KEY || "demo_key";
const PIPRAPAY_BASE_URL = process.env.PIPRAPAY_BASE_URL || "https://piprapay.com";

const api = axios.create({
  baseURL: PIPRAPAY_BASE_URL,
  headers: {
    "MHS-PIPRAPAY-API-KEY": PIPRAPAY_API_KEY,
    "mh-piprapay-api-key": PIPRAPAY_API_KEY, // Supporting both legacy and new headers
    "Content-Type": "application/json",
  },
});

export interface CreateChargeRequest {
  full_name: string;
  email_mobile: string;
  amount: string;
  metadata: any;
  redirect_url: string;
  cancel_url: string;
  webhook_url: string;
  currency: string;
  return_type: "GET" | "POST";
}

export interface VerifyPaymentRequest {
  pp_id: string;
}

export async function createPipraPayCharge(data: CreateChargeRequest) {
  try {
    const response = await api.post("/api/create-charge", data);
    return response.data;
  } catch (error: any) {
    console.error("PipraPay Create Charge Error:", error.response?.data || error.message);
    throw error;
  }
}

export async function verifyPipraPayPayment(pp_id: string) {
  try {
    const response = await api.post("/api/verify-payment", { pp_id });
    return response.data;
  } catch (error: any) {
    console.error("PipraPay Verify Payment Error:", error.response?.data || error.message);
    throw error;
  }
}
