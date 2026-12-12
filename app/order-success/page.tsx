import { redirect } from "next/navigation";
import { getStripe } from "@/lib/stripe";
import PaymentSuccess, { PaidOrder, PaymentNotCompleted } from "./PaymentSuccess";

// Stripe sends the user here after paying: /order-success?session_id=cs_test_...
// This is a Server Component, so it can ask Stripe (with the secret key)
// whether the payment really went through. Never trust the URL alone.
export default async function OrderSuccess({ searchParams }: PageProps<"/order-success">) {
  const { session_id } = await searchParams;
  if (typeof session_id !== "string") redirect("/");

  const stripe = getStripe();
  let session;
  try {
    session = await stripe.checkout.sessions.retrieve(session_id);
  } catch {
    redirect("/");
  }

  if (session.payment_status !== "paid") return <PaymentNotCompleted />;

  const { data: lineItems } = await stripe.checkout.sessions.listLineItems(session_id);

  // Only pass plain data (no Stripe objects, no secrets) to the client component
  const order: PaidOrder = {
    email: session.customer_details?.email ?? null,
    items: lineItems.map((item) => ({
      id: item.id,
      name: item.description ?? "Item",
      quantity: item.quantity ?? 1,
      total: item.amount_total / 100, // cents → dollars
    })),
    shippingFee: (session.shipping_cost?.amount_total ?? 0) / 100,
    total: (session.amount_total ?? 0) / 100,
  };

  return <PaymentSuccess order={order} />;
}
