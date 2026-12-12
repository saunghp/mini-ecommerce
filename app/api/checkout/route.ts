import { getStripe } from "@/lib/stripe";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "@/lib/pricing";
import { Product } from "@/types/general-types";

interface CheckoutRequest {
  items: { id: number; quantity: number }[];
  email?: string;
}

// POST /api/checkout
// Receives product ids + quantities (never prices!), looks up the real prices,
// and creates a Stripe Checkout Session. Returns the URL of Stripe's payment page.
export async function POST(request: Request) {
  let body: CheckoutRequest;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const { items, email } = body;
  if (!Array.isArray(items) || items.length === 0) {
    return Response.json({ error: "Your cart is empty" }, { status: 400 });
  }

  try {
    // The server decides the price: fetch each product from the products API
    const products = await Promise.all(
      items.map(async (item) => {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/products/${Number(item.id)}`);
        if (!res.ok) throw new Error(`Product ${item.id} not found`);
        const product: Product = await res.json();
        const quantity = Math.min(99, Math.max(1, Math.floor(Number(item.quantity) || 1)));
        return { product, quantity };
      }),
    );

    const subtotal = products.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);
    const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const origin = new URL(request.url).origin;

    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      customer_email: email || undefined,
      line_items: products.map(({ product, quantity }) => ({
        quantity,
        price_data: {
          currency: "usd",
          unit_amount: Math.round(product.price * 100), // Stripe works in cents
          product_data: { name: product.title, images: [product.thumbnail] },
        },
      })),
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            display_name: shippingFee === 0 ? "Free shipping" : "Standard shipping",
            fixed_amount: { amount: Math.round(shippingFee * 100), currency: "usd" },
          },
        },
      ],
      // Stripe replaces {CHECKOUT_SESSION_ID} with the real id
      success_url: `${origin}/order-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/place-order`,
    });

    return Response.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return Response.json({ error: "Could not start the payment. Please try again." }, { status: 500 });
  }
}
