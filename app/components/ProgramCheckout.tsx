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
  const [method, setMethod] = useState<"razorpay" | null>(null);
  const [razorpayCurrency, setRazorpayCurrency] = useState<"INR" | "USD">("USD");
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
    setMethod(null);
    setMessage("Payment verified. Your OKIRO 60 PDF is ready to download.");
  }

  async function startRazorpay(currency: "INR" | "USD") {
    setBusy(true);
    setMessage("");
    try {
      const orderResponse = await fetch("/api/razorpay/order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ currency }) });
      const order = await orderResponse.json();
      if (!orderResponse.ok) throw new Error(order.error || "Unable to start Razorpay checkout.");
      if (!window.Razorpay) throw new Error("Razorpay checkout is still loading. Try again.");
      const checkout = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: "OKIRO",
        description: "OKIRO — 60-Day Training Program",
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
        <>
          <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />

        </>
      )}
      <div className="w c">
        <span className="kick">60 days. One clear plan.</span>
        <h2 style={{ marginTop: 8 }}>Start <em>OKIRO 60.</em></h2>
        <div className="card checkout-card" style={{ maxWidth: 620, margin: "28px auto 0", textAlign: "left" }}>
          <div className="checkout-heading"><span className="checkout-mark">O</span><div><span className="checkout-eyebrow">YOUR NEXT 60 DAYS START HERE</span><h3>OKIRO — 60-Day Training Program</h3></div></div>
          <p className="checkout-description">A clear 60-day plan, ready to download. One-time payment. No subscription.</p>
          {purchaseChecked && hasPurchased ? (
            <div style={{ marginTop: 18 }}>
              <a
                href="/images/OKIRO-60.pdf"
                download="OKIRO-60.pdf"
                className="btn"
                style={{ display: "block", width: "100%", marginTop: 14, textAlign: "center", textDecoration: "none" }}
              >
                Download OKIRO 60 PDF
              </a>
            </div>
          ) : !purchaseChecked ? (
            <p>Checking purchase status…</p>
          ) : (
            <>
              <div className="checkout-price-row"><div><span className="checkout-eyebrow">ONE-TIME PAYMENT</span><div className="big">{method === "razorpay" ? (razorpayCurrency === "INR" ? "₹831" : "$1.00")  : "$1.00"} <span style={{ fontSize: 14, fontWeight: 700 }}>{method === "razorpay" ? razorpayCurrency : "USD"}</span></div></div><span className="checkout-secure">✓ Secure checkout</span></div>
              <p className="checkout-label">Choose your payment method</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <button type="button" className="payment-method payment-method-razorpay" aria-pressed={method === "razorpay"} onClick={() => { setRazorpayCurrency("USD"); setMethod("razorpay"); setMessage(""); }}>
                  <span>Pay now <small> · Secure payment</small></span>
                </button>

              </div>
              {method === "razorpay" && (
                <div className="checkout-region" style={{ marginTop: 18 }}>
                  <p className="checkout-label" style={{ marginBottom: 10 }}>Choose your region</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <button
                      type="button"
                      className="payment-method"
                      aria-pressed={razorpayCurrency === "USD"}
                      onClick={() => { setRazorpayCurrency("USD"); setMessage(""); }}
                    >
                      <span>Global · $1.00 USD</span>
                    </button>
                    <button
                      type="button"
                      className="payment-method"
                      aria-pressed={razorpayCurrency === "INR"}
                      onClick={() => { setRazorpayCurrency("INR"); setMessage(""); }}
                    >
                      <span>UPI · ₹831 INR</span>
                    </button>
                  </div>
                  <p className="checkout-note">Global checkout is $1.00 USD. Available payment methods depend on your region and account.</p>
                  <button className="btn" type="button" disabled={busy} onClick={() => startRazorpay(razorpayCurrency)} style={{ width: "100%", marginTop: 16 }}>
                    {busy ? "Please wait…" : "Continue to checkout"}
                  </button>
                </div>
              )}

            </>
          )}
          {message && <p role="status" aria-live="polite" style={{ marginTop: 12 }}>{message}</p>}
        </div>
      </div>
    </section>
  );
}
