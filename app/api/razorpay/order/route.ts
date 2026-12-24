import { NextResponse } from "next/server";

export const runtime = "nodejs";

const PRICES = {
  INR: 83500,
  USD: 900,
} as const;

type Currency = keyof typeof PRICES;

export async function POST(request: Request) {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) return NextResponse.json({ error: "Razorpay is not configured yet." }, { status: 503 });

  let currency: Currency = "INR";
  try {
    const body = await request.json();
    if (body.currency !== undefined) {
      if (body.currency !== "INR" && body.currency !== "USD") {
        return NextResponse.json({ error: "Unsupported payment currency." }, { status: 400 });
      }
      currency = body.currency;
    }
  } catch {
    // An empty request keeps the existing INR checkout behaviour.
  }

  const amount = PRICES[currency];
  const response = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: "Basic " + Buffer.from(`${keyId}:${keySecret}`).toString("base64"),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount,
      currency,
      receipt: `okiro_${currency.toLowerCase()}_${Date.now()}`,
      notes: { product: "OKIRO 60 — 60-Day Training Program" },
    }),
    cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok) return NextResponse.json({ error: data.error?.description || "Could not create payment order." }, { status: 502 });
  return NextResponse.json({ orderId: data.id, amount, currency, keyId });
}
