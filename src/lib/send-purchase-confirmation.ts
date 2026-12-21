type PurchaseEmailInput = {
  customerName: string;
  customerEmail: string;
  orderId: string;
  amount: number;
  productName: string;
  downloadUrl?: string;
};

export async function sendPurchaseConfirmation(
  order: PurchaseEmailInput
) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || apiKey === "re_your_api_key_here") {
    throw new Error("Resend API key is missing.");
  }

  if (!from) {
    throw new Error("Resend sender email is missing.");
  }

  const downloadSection = order.downloadUrl
    ? `<a href="${order.downloadUrl}" style="display:inline-block;background:#6d28d9;color:#fff;padding:15px 28px;border-radius:9px;text-decoration:none;font-weight:bold;">Download Your E-book</a>`
    : `<p>Your secure download link will be provided separately when delivery is available.</p>`;

  const html = `
  <div style="background:#f5f3ff;padding:35px 15px;font-family:Arial,sans-serif;">
    <div style="max-width:580px;margin:auto;background:#ffffff;border-radius:16px;padding:35px;color:#25213a;">
      <h1 style="color:#6d28d9;margin-top:0;">Digitoot</h1>
      <h2>Thank you for your purchase, ${escapeHtml(order.customerName)}!</h2>
      <p>Your payment has been verified and your purchase is confirmed.</p>
      <div style="background:#f5f3ff;padding:20px;border-radius:12px;margin:25px 0;">
        <p><strong>Product:</strong> ${escapeHtml(order.productName)}</p>
        <p><strong>Order ID:</strong> ${escapeHtml(order.orderId)}</p>
        <p><strong>Amount Paid:</strong> ₹${order.amount}</p>
      </div>
      ${downloadSection}
      <p style="color:#777;font-size:13px;margin-top:30px;">Keep this email for your purchase records.</p>
      <p>Thank you for choosing Digitoot.</p>
    </div>
  </div>`;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [order.customerEmail],
      subject: "Your Digitoot Purchase is Confirmed!",
      html,
      text: `Thank you ${order.customerName}. Your verified purchase ${order.orderId} for ${order.productName} is confirmed. Amount paid: INR ${order.amount}.`,
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Resend email delivery failed.");
  }

  return result;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}
