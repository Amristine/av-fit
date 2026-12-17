"use client";

import Script from "next/script";
import { CalendarDays, Target, CreditCard, ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
    paypal?: { Buttons: (options: Record<string, unknown>) => { render: (selector: string) => Promise<void> } };
  }
}

export default function ProgramCheckout() {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [method, setMethod] = useState<"razorpay" | "paypal" | null>(null);
  const [paypalReady, setPaypalReady] = useState(false);
  const paypalClientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;

  useEffect(() => {
    if (method !== "paypal" || !paypalReady || !window.paypal) return;
    const container = document.getElementById("paypal-button-container");
    if (!container || container.dataset.ready === "true") return;
    container.dataset.ready = "true";
    window.paypal.Buttons({
      createOrder: async () => {
        const response = await fetch("/api/paypal/order", { method: "POST" });
        const data = await response.json();
        if (!response.ok || !data.orderId) throw new Error(data.error || "Could not create PayPal order.");
        return data.orderId;
      },
      onApprove: async (data: { orderID: string }) => {
        setBusy(true);
        setMessage("");
        try {
          const response = await fetch("/api/paypal/capture", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ orderId: data.orderID }) });
          const result = await response.json();
          setMessage(response.ok && result.verified ? "Payment verified. Thank you for purchasing KAKUSEI 60!" : (result.error || "PayPal payment verification failed."));
        } catch {
          setMessage("PayPal payment could not be verified. Please contact support before trying again.");
        } finally {
          setBusy(false);
        }
      },
      onError: () => {
        setMessage("PayPal checkout could not be loaded. Check your PayPal Sandbox credentials and try again.");
        container.dataset.ready = "false";
      },
    }).render("#paypal-button-container").catch(() => {
      setMessage("PayPal buttons could not be displayed. Check your PayPal Client ID and environment.");
      container.dataset.ready = "false";
    });
  }, [method, paypalReady]);

  async function startRazorpay() {
    setBusy(true);
    setMessage("");
    try {
      const orderResponse = await fetch("/api/razorpay/order", { method: "POST" });
      const order = await orderResponse.json();
      if (!orderResponse.ok) throw new Error(order.error || "Unable to start Razorpay checkout.");
      if (!window.Razorpay) throw new Error("Razorpay checkout is still loading. Try again.");
      const checkout = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: "AV FIT",
        description: "KAKUSEI 60 — 60-Day Training Program",
        handler: async (result: Record<string, string>) => {
          const verify = await fetch("/api/razorpay/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(result) });
          const data = await verify.json();
          setMessage(verify.ok && data.verified ? "Payment verified. Thank you for purchasing KAKUSEI 60!" : (data.error || "Payment verification failed."));
        },
        modal: { ondismiss: () => setMessage("Checkout closed. No payment was confirmed.") },
        theme: { color: "#315fdb" },
      });
      checkout.open();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Payment could not be started.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="program">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
      {paypalClientId && (
        <Script
          src={`https://www.paypal.com/sdk/js?client-id=${paypalClientId}&currency=USD&intent=capture`}
          strategy="afterInteractive"
          onLoad={() => setPaypalReady(true)}
          onError={() => setMessage("PayPal SDK failed to load. Check that NEXT_PUBLIC_PAYPAL_CLIENT_ID is your Sandbox Client ID.")}
        />
      )}
      <div className="w c">
        <div className="program-intro">
          <span className="program-eyebrow"><CalendarDays size={15} strokeWidth={2.4} /> 60 DAYS. ONE CLEAR PLAN.</span>
          <h2>Start <em>KAKUSEI 60.</em></h2>
          <p className="program-subtitle">A focused 60-day training plan. One purchase, one clear path forward.</p>
          <div className="program-highlights" aria-label="Program details">
            <span><Target size={17} /> Structured training</span>
            <span><CreditCard size={17} /> One-time payment</span>
          </div>
          <div className="program-scroll-cue" aria-hidden="true"><ArrowDown size={16} /></div>
        </div>
        <div className="card" style={{ maxWidth: 560, margin: "28px auto 0", textAlign: "left" }}>
          <h3>KAKUSEI 60 — 60-Day Training Program</h3>
          <p>One-time payment. Get started with your 60-day training journey.</p>
          <div className="big">₹1</div>
          <p style={{ fontWeight: 800, marginTop: 8 }}>Choose your payment method</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <button type="button" className={`btn ${method === "razorpay" ? "" : "o"}`} aria-pressed={method === "razorpay"} onClick={() => { setMethod("razorpay"); setMessage(""); }} style={{ width: "100%", padding: "12px 8px", fontSize: ".78rem" }}>Razorpay</button>
            <button type="button" className={`btn ${method === "paypal" ? "" : "o"}`} aria-pressed={method === "paypal"} onClick={() => { setMethod("paypal"); setMessage(""); }} style={{ width: "100%", padding: "12px 8px", fontSize: ".78rem" }}>PayPal</button>
          </div>
          {method === "razorpay" && (
            <button className="btn" type="button" disabled={busy} onClick={startRazorpay} style={{ width: "100%", marginTop: 14 }}>
              {busy ? "Please wait…" : "Continue with Razorpay"}
            </button>
          )}
          {method === "paypal" && (
            <div style={{ marginTop: 14 }}>
              {!paypalClientId ? (
                <p role="alert">PayPal is unavailable: NEXT_PUBLIC_PAYPAL_CLIENT_ID is not configured in Vercel.</p>
              ) : !paypalReady ? (
                <p>Loading PayPal…</p>
              ) : (
                <div id="paypal-button-container" />
              )}
            </div>
          )}
          {message && <p role="status" aria-live="polite" style={{ marginTop: 12 }}>{message}</p>}
        </div>
      </div>
    </section>
  );
}
