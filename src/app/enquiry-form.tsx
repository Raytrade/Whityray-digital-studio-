"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function EnquiryForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("Business website");
  const [budget, setBudget] = useState("Please advise");
  const [details, setDetails] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = [
      "Hello WhityRay Digital Studio, I'd like to make a project enquiry.",
      "",
      `Name: ${name}`,
      `Email: ${email || "Not provided"}`,
      `Service: ${service}`,
      `Budget: ${budget}`,
      `Project details: ${details}`
    ].join("\n");
    window.open(`https://wa.me/2349164029756?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  const field = "mt-2 w-full rounded-xl border border-white/10 bg-[#0d1111] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-lime";

  return (
    <form onSubmit={submit} className="grid gap-5 rounded-2xl border border-white/10 bg-[#111615] p-6 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-xs font-medium text-white/65">Your name *
          <input className={field} value={name} onChange={e => setName(e.target.value)} placeholder="Full name" required />
        </label>
        <label className="text-xs font-medium text-white/65">Email address
          <input className={field} type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-xs font-medium text-white/65">What do you need?
          <select className={field} value={service} onChange={e => setService(e.target.value)}>
            <option>Business website</option><option>Landing page</option><option>Online store</option><option>Website redesign</option><option>Web application</option><option>Other</option>
          </select>
        </label>
        <label className="text-xs font-medium text-white/65">Estimated budget
          <select className={field} value={budget} onChange={e => setBudget(e.target.value)}>
            <option>Please advise</option><option>Under $100</option><option>$100–$300</option><option>$300–$700</option><option>$700+</option><option>To be discussed</option>
          </select>
        </label>
      </div>
      <label className="text-xs font-medium text-white/65">Tell us about your project *
        <textarea className={field + " min-h-32 resize-y"} value={details} onChange={e => setDetails(e.target.value)} placeholder="What are you building, and what should the website help you achieve?" required />
      </label>
      <button type="submit" className="inline-flex w-fit items-center rounded-full bg-lime px-7 py-4 text-sm font-bold text-ink transition hover:bg-white">Send enquiry on WhatsApp <ArrowUpRight className="ml-2 h-4 w-4"/></button>
      <p className="text-[11px] leading-5 text-white/35">Your message opens in WhatsApp for you to review and send. This form does not store submissions on the website.</p>
    </form>
  );
}
