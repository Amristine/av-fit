"use client";

import Script from "next/script";
import { useState } from "react";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
    paypal?: { Buttons: (options: Record<string, unknown>) => { render: (selector: string) => void } };
  }
}

export default function ProgramCheckout() {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const paypalClientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;

  function mountPayPal() {
    if (!window.paypal || document.getElementById("paypal-button-container")?.dataset.ready) return;
    const container = document.getElementById("paypal-button-container");
    if (!container) return;
    container.dataset.ready = "true";
    window.paypal.Buttons({
      createOrder: async () => {
        const response = await fetch("/api/paypal/order", { method: "POST" });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not create PayPal order.");
        return data.orderId;
      },
      onApprove: async (data: { orderID: string }) => {
        setBusy(true);
        try {
          const response = await fetch("/api/paypal/capture", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ orderId: data.orderID }) });
          const result = await response.json();
          setMessage(response.ok && result.verified ? "Payment verified. Thank you for purchasing KAKUSEI 60!" : (result.error || "PayPal payment verification failed."));
        } catch { setMessage("PayPal payment could not be verified."); }
        finally { setBusy(false); }
      },
      onError: () => setMessage("PayPal checkout could not be completed. Please try again."),
    }).render("#paypal-button-container");
  }

  async function startRazorpay() {
    setBusy(true); setMessage("");
    try {
      const orderResponse = await fetch("/api/razorpay/order", { method: "POST" });
      const order = await orderResponse.json();
      if (!orderResponse.ok) throw new Error(order.error || "Unable to start Razorpay checkout.");
      if (!window.Razorpay) throw new Error("Razorpay checkout is still loading. Try again.");
      const checkout = new window.Razorpay({
        key: order.keyId, amount: order.amount, currency: order.currency, order_id: order.orderId,
        name: "AV FIT", description: "KAKUSEI 60 — 60-Day Training Program",
        handler: async (result: Record<string, string>) => {
          const verify = await fetch("/api/razorpay/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(result) });
          const data = await verify.json();
          setMessage(verify.ok && data.verified ? "Payment verified. Thank you for purchasing KAKUSEI 60!" : (data.error || "Payment verification failed."));
        },
        modal: { ondismiss: () => setMessage("Checkout closed. No payment was confirmed.") },
        theme: { color: "#315fdb" },
      });
      checkout.open();
    } catch (error) { setMessage(error instanceof Error ? error.message : "Payment could not be started."); }
    finally { setBusy(false); }
  }

  return (
    <section id="program">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
      {paypalClientId && <Script src={`https://www.paypal.com/sdk/js?client-id=${paypalClientId}&currency=USD&intent=capture`} strategy="afterInteractive" onLoad={mountPayPal} />}
      <div className="w c">
        <span className="kick">60 days. One clear plan.</span>
        <h2 style={{ marginTop: 8 }}>Start <em>KAKUSEI 60.</em></h2>
        <div className="card" style={{ maxWidth: 560, margin: "28px auto 0", textAlign: "left" }}>
          <h3>KAKUSEI 60 — 60-Day Training Program</h3>
          <p>One-time payment. Get started with your 60-day training journey.</p>
          <div className="big">₹1</div>
          <button className="btn" type="button" disabled={busy} onClick={startRazorpay}>{busy ? "Please wait…" : "Pay ₹1 with Razorpay"}</button>
          <div id="paypal-button-container" />
          {!paypalClientId && <p style={{ fontSize: ".85rem", color: "var(--navy2)" }}>PayPal will appear after its client ID is configured.</p>}
          {message && <p role="status" aria-live="polite">{message}</p>}
        </div>
      </div>
    </section>
  );
}
