import { NextResponse } from "next/server";

export const runtime = "nodejs";
const PRICE_USD = "0.01";

async function paypalToken() {
  const id = process.env.PAYPAL_CLIENT_ID, secret = process.env.PAYPAL_CLIENT_SECRET;
  if (!id || !secret) throw new Error("PayPal is not configured yet.");
  const base = process.env.PAYPAL_ENV === "live" ? "https://api-m.paypal.com" : "https://api-m.sandbox.paypal.com";
  const response = await fetch(`${base}/v1/oauth2/token`, {
    method: "POST",
    headers: { Authorization: "Basic " + Buffer.from(`${id}:${secret}`).toString("base64"), "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok) throw new Error("Could not authenticate with PayPal.");
  return { token: data.access_token, base };
}

export async function POST() {
  try {
    const { token, base } = await paypalToken();
    const response = await fetch(`${base}/v2/checkout/orders`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        intent: "CAPTURE",
        purchase_units: [{ description: "KAKUSEI 60 — 60-Day Training Program", amount: { currency_code: "USD", value: PRICE_USD } }],
      }),
      cache: "no-store",
    });
    const data = await response.json();
    if (!response.ok) return NextResponse.json({ error: data.message || "Could not create PayPal order." }, { status: 502 });
    return NextResponse.json({ orderId: data.id });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "PayPal setup error." }, { status: 503 });
  }
}
