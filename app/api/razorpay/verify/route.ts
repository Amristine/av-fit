import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
const EXPECTED_AMOUNTS = { INR: 83100, USD: 100 } as const;

export async function POST(request: Request) {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !secret) return NextResponse.json({ error: "Razorpay is not configured." }, { status: 503 });

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await request.json();
  if (![razorpay_order_id, razorpay_payment_id, razorpay_signature].every((v) => typeof v === "string" && v.length)) {
    return NextResponse.json({ error: "Missing payment verification details." }, { status: 400 });
  }

  const expected = createHmac("sha256", secret).update(`${razorpay_order_id}|${razorpay_payment_id}`).digest("hex");
  const a = Buffer.from(expected), b = Buffer.from(razorpay_signature);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return NextResponse.json({ error: "Payment signature verification failed." }, { status: 400 });
  }

  const paymentResponse = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(razorpay_payment_id)}`, {
    headers: { Authorization: "Basic " + Buffer.from(`${keyId}:${secret}`).toString("base64") },
    cache: "no-store",
  });
  const payment = await paymentResponse.json();
  const expectedAmount = typeof payment.currency === "string"
    ? EXPECTED_AMOUNTS[payment.currency as keyof typeof EXPECTED_AMOUNTS]
    : undefined;
  if (!paymentResponse.ok || payment.order_id !== razorpay_order_id || payment.status !== "captured" || expectedAmount === undefined || payment.amount !== expectedAmount) {
    return NextResponse.json({ error: "Payment is not captured or does not match the program price." }, { status: 400 });
  }

  return NextResponse.json({ verified: true, paymentId: razorpay_payment_id });
}
