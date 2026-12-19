"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

const PURCHASE_KEY = "kakusei60_purchase_verified";

export default function ProgramCheckout() {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [purchaseChecked, setPurchaseChecked] = useState(false);
  const [hasPurchased, setHasPurchased] = useState(false);

  useEffect(() => {
    try {
      setHasPurchased(window.localStorage.getItem(PURCHASE_KEY) === "true");
    } catch {
      // If browser storage is unavailable, keep the normal checkout visible.
    } finally {
      setPurchaseChecked(true);
    }
  }, []);

  function markPurchased() {
    try {
      window.localStorage.setItem(PURCHASE_KEY, "true");
    } catch {
      // The verified payment still succeeds; persistence may be unavailable.
    }
    setHasPurchased(true);
    setMessage("Payment verified. Your KAKUSEI 60 PDF is ready to download.");
  }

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
          try {
            const verify = await fetch("/api/razorpay/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(result) });
            const data = await verify.json();
            if (verify.ok && data.verified) {
              markPurchased();
            } else {
              setMessage(data.error || "Payment verification failed.");
            }
          } catch {
            setMessage("Payment could not be verified. Please contact support before trying again.");
          }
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
      {!hasPurchased && (
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
      )}
      <div className="w c">
        <span className="kick">60 days. One clear plan.</span>
        <h2 style={{ marginTop: 8 }}>Start <em>KAKUSEI 60.</em></h2>
        <div className="card" style={{ maxWidth: 560, margin: "28px auto 0", textAlign: "left" }}>
          <h3>KAKUSEI 60 — 60-Day Training Program</h3>
          <p>One-time payment. Get started with your 60-day training journey.</p>
          {purchaseChecked && hasPurchased ? (
            <div style={{ marginTop: 18 }}>
              <a
                href="/images/OKIRO-60.pdf"
                download="OKIRO-60.pdf"
                className="btn"
                style={{ display: "block", width: "100%", marginTop: 14, textAlign: "center", textDecoration: "none" }}
              >
                Download KAKUSEI 60 PDF
              </a>
            </div>
          ) : !purchaseChecked ? (
            <p>Checking purchase status…</p>
          ) : (
            <>
              <div className="big">₹1</div>
              <p style={{ fontWeight: 800, marginTop: 8 }}>Complete your payment</p>
              <button
                type="button"
                className="payment-method payment-method-razorpay"
                disabled={busy}
                onClick={startRazorpay}
                style={{ width: "100%" }}
              >
                {busy ? "Please wait…" : "Continue with Razorpay"}
              </button>
            </>
          )}
          {message && <p role="status" aria-live="polite" style={{ marginTop: 12 }}>{message}</p>}
        </div>
      </div>
    </section>
  );
}
