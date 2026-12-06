 "use client";
import { FormEvent, useEffect, useState } from "react";

export default function LeadForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [interest, setInterest] = useState("Furniture");
  useEffect(() => {
    const saved = sessionStorage.getItem("leadInterest");
    if (saved) setInterest(saved);
  }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setStatus("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Please try again.");
      setStatus("Thank you. Your enquiry has been received. Our team will contact you.");
      form.reset(); setInterest("Furniture"); sessionStorage.removeItem("leadInterest");
    } catch (err) { setStatus(err instanceof Error ? err.message : "Something went wrong."); }
    finally { setBusy(false); }
  }
  return <form className="lead-form" onSubmit={submit}>
    <span className="eyebrow">ENQUIRY FORM</span><h3>Tell us what you have in mind.</h3><p className="form-sub">Fields marked * are required.</p>
    <div className="form-row"><label>Full name *<input name="name" required minLength={2} maxLength={80} placeholder="Your name"/></label><label>Phone number *<input name="phone" required inputMode="tel" pattern="[+]?[0-9 ()-]{8,18}" placeholder="+91 98765 43210"/></label></div>
    <div className="form-row"><label>Email address<input name="email" type="email" maxLength={120} placeholder="you@example.com"/></label><label>City / locality *<input name="location" required maxLength={100} placeholder="e.g. Palampur"/></label></div>
    <label>I'm interested in *<select name="interest" value={interest} onChange={e=>setInterest(e.target.value)} required><option>Furniture</option><option>Interior Design</option><option>Furniture: Beds & Bedroom</option><option>Furniture: Sofas & Living</option><option>Furniture: Dining</option><option>Furniture: Storage & Wardrobes</option><option>Interiors: Complete Home Interiors</option><option>Interiors: Modular Kitchens</option><option>Interiors: Bedroom Interiors</option><option>Interiors: Living Room Design</option></select></label>
    <label>Tell us a little about your requirement<textarea name="message" rows={4} maxLength={1500} placeholder="Product, room, approximate size, timeline or anything else you'd like us to know."/></label>
    <div className="consent"><input type="checkbox" name="consent" value="yes" required/><span>I agree to the <a href="/privacy" target="_blank">Privacy Policy and Terms</a>, and consent to Dhiman Enterprises contacting me by phone, SMS, email or WhatsApp about this enquiry. *</span></div>
    <input name="website" tabIndex={-1} autoComplete="off" className="honeypot" aria-hidden="true"/>
    <button className="button button-dark submit-button" disabled={busy}>{busy ? "Sending…" : "Send enquiry"} <span>↗</span></button>
    <p className="form-status" role="status">{status}</p><small className="form-privacy">Your details will only be used to respond to your enquiry. Please don't include sensitive personal information.</small>
  </form>;
}