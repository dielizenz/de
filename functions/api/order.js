// Cloudflare Pages Function: POST /api/order
// Emails each completed order to you via Resend (https://resend.com, free tier).
// Set these as environment variables in the Cloudflare Pages dashboard:
//   RESEND_API_KEY   your Resend API key
//   ORDER_TO         where order emails are sent (your inbox)
//   ORDER_FROM       a verified Resend sender, e.g. orders@yourdomain.com

export async function onRequestPost({ request, env }) {
  let data;
  try {
    data = await request.json();
  } catch {
    return new Response("bad request", { status: 400 });
  }

  const b = data.buyer || {};
  const text =
    `New order\n\n` +
    `Product: ${data.product}\n` +
    `Amount: ${data.amount} ${data.currency}\n` +
    `PayPal order: ${data.orderId}\n\n` +
    `Name: ${b.first} ${b.last}\n` +
    `Email: ${b.email}\n`;

  if (!env.RESEND_API_KEY || !env.ORDER_TO || !env.ORDER_FROM) {
    // Not configured yet: don't fail the customer, just log.
    console.log("ORDER (email not configured):", text);
    return new Response(JSON.stringify({ ok: true, emailed: false }), { headers: { "Content-Type": "application/json" } });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.ORDER_FROM,
      to: env.ORDER_TO,
      subject: `New order: ${data.product} (${data.amount} ${data.currency})`,
      text,
    }),
  });

  return new Response(JSON.stringify({ ok: res.ok, emailed: res.ok }), {
    status: res.ok ? 200 : 502,
    headers: { "Content-Type": "application/json" },
  });
}
