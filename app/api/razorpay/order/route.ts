import { NextResponse } from "next/server";

export const runtime = "nodejs";
const PRICE_PAISE = 83100;

export async function POST() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) return NextResponse.json({ error: "Razorpay is not configured yet." }, { status: 503 });

  const response = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: "Basic " + Buffer.from(`${keyId}:${keySecret}`).toString("base64"),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ amount: PRICE_PAISE, currency: "INR", receipt: `avfit_${Date.now()}`, notes: { product: "KAKUSEI 60 — 60-Day Training Program" } }),
    cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok) return NextResponse.json({ error: data.error?.description || "Could not create payment order." }, { status: 502 });
  return NextResponse.json({ orderId: data.id, amount: PRICE_PAISE, currency: "INR", keyId });
}
