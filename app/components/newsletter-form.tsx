"use client";

import { useState } from "react";
import { newsletter } from "@/app/content/site";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // TODO: not wired up yet — point this at Mailchimp/Buttondown/a route handler
  // before launch. Right now it only acknowledges the input locally.
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <p className="text-sm text-gold" role="status">
        Thanks — we&apos;ll let you know where we pop up next.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-wrap gap-3">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="you@email.com"
        className="min-w-0 flex-1 border border-border bg-transparent px-4 py-3 text-sm text-cream placeholder:text-muted-foreground focus:border-gold focus:outline-none"
      />
      <button
        type="submit"
        className="border border-gold px-6 py-3 text-[0.7rem] uppercase tracking-[0.22em] text-gold transition-colors duration-300 hover:bg-gold hover:text-ink"
      >
        {newsletter.cta}
      </button>
    </form>
  );
}
