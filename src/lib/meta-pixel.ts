"use client";

type PurchaseOrder = {
  orderId: string;
  amount: number;
  status: string;
};

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
  }
}

export function trackMetaPurchase(order: PurchaseOrder) {
  if (
    !order ||
    order.status !== "paid" ||
    order.amount !== 199 ||
    typeof order.orderId !== "string" ||
    !order.orderId.trim()
  ) {
    return;
  }

  if (typeof window === "undefined" || typeof window.fbq !== "function") {
    return;
  }

  const storageKey = `digitoot_meta_purchase_${order.orderId}`;

  try {
    if (localStorage.getItem(storageKey) === "sent") return;

    window.fbq(
      "track",
      "Purchase",
      {
        value: 199,
        currency: "INR",
        content_name: "Behind the Screen - The Faceless Creator Playbook",
        content_ids: ["behind-the-screen"],
        content_type: "product"
      },
      {
        eventID: order.orderId
      }
    );

    localStorage.setItem(storageKey, "sent");
  } catch (error) {
    console.error("Meta Purchase tracking error:", error);
  }
}
