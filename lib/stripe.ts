import Stripe from "stripe";

// Server-only: uses the secret key. Never import this from a "use client" file.
// Created lazily so `next build` doesn't fail when the key isn't set.
let stripeClient: Stripe | null = null;

export function getStripe(): Stripe {
  if (!stripeClient) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) throw new Error("STRIPE_SECRET_KEY is missing. Add it to your .env file.");
    stripeClient = new Stripe(key);
  }
  return stripeClient;
}
