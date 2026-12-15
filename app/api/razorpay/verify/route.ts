import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return NextResponse.json({ error: "Razorpay is not configured." }, { status: 503 });
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await request.json();
  if (![razorpay_order_id, razorpay_payment_id, razorpay_signature].every((v) => typeof v === "string" && v.length)) {
    return NextResponse.json({ error: "Missing payment verification details." }, { status: 400 });
  }
  const expected = createHmac("sha256", secret).update(`${razorpay_order_id}|${razorpay_payment_id}`).digest("hex");
  const a = Buffer.from(expected), b = Buffer.from(razorpay_signature);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return NextResponse.json({ error: "Payment verification failed." }, { status: 400 });
  return NextResponse.json({ verified: true, paymentId: razorpay_payment_id });
}
