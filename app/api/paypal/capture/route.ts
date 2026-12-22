import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const { orderId } = await request.json();
    if (typeof orderId !== "string" || !orderId) return NextResponse.json({ error: "Missing PayPal order ID." }, { status: 400 });
    const id = process.env.PAYPAL_CLIENT_ID, secret = process.env.PAYPAL_CLIENT_SECRET;
    if (!id || !secret) return NextResponse.json({ error: "PayPal is not configured." }, { status: 503 });
    const base = process.env.PAYPAL_ENV === "live" ? "https://api-m.paypal.com" : "https://api-m.sandbox.paypal.com";
    const auth = await fetch(`${base}/v1/oauth2/token`, {
      method: "POST",
      headers: { Authorization: "Basic " + Buffer.from(`${id}:${secret}`).toString("base64"), "Content-Type": "application/x-www-form-urlencoded" },
      body: "grant_type=client_credentials",
      cache: "no-store",
    });
    const authData = await auth.json();
    if (!auth.ok) return NextResponse.json({ error: "PayPal authentication failed." }, { status: 502 });
    const response = await fetch(`${base}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {
      method: "POST",
      headers: { Authorization: `Bearer ${authData.access_token}`, "Content-Type": "application/json" },
      cache: "no-store",
    });
    const data = await response.json();
    const capture = data.purchase_units?.[0]?.payments?.captures?.[0];
    if (!response.ok || data.status !== "COMPLETED" || capture?.amount?.currency_code !== "USD" || capture?.amount?.value !== "9.00") {
      return NextResponse.json({ error: "PayPal payment could not be confirmed." }, { status: 400 });
    }
    return NextResponse.json({ verified: true, captureId: capture.id });
  } catch {
    return NextResponse.json({ error: "Could not capture PayPal payment." }, { status: 500 });
  }
}
