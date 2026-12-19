export const runtime = "nodejs";
export const maxDuration = 60;

/* Admin backfill for the Rs 49 products (coach call, course quiz, /start
   doctor consultation): marks leads paid in TeleCRM for payments that were
   captured but never reached TeleCRM, because the buyer approved UPI after
   Checkout had timed out or closed the tab while paying (see lib/rs49-crm.ts).
   Since 19 Dec 2026 the Razorpay webhook does this as payments arrive; this
   catches up on the ones before.

   POST /api/admin/payments/sync-49?days=14  (admin sign-in; the Payments page
   has a button). Reads Razorpay payments of the last `days` days (1-30,
   default 7), keeps the captured Rs 49 ones whose order says which product
   they were, and sets the same TeleCRM fields /verify sets. Safe to run more
   than once: a lead already marked paid is written with the same values. */

import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import { requireAuth } from "@/lib/auth/middleware";
import { RS49_AMOUNTS_PAISE, fetchRs49Order, markRs49Paid, type Rs49Order, type Rs49Product } from "@/lib/rs49-crm";

type RzpPayment = { id: string; order_id?: string | null; amount: number | string; status: string; created_at: number };

const TIME_BUDGET_MS = 50_000;

export async function POST(request: NextRequest) {
  const { authorized, response } = await requireAuth(request, ["admin"]);
  if (!authorized) return response!;

  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    return NextResponse.json({ success: false, error: "Payment gateway not configured" }, { status: 500 });
  }

  const started = Date.now();
  const daysParam = Number(new URL(request.url).searchParams.get("days") ?? "7");
  const days = Number.isFinite(daysParam) ? Math.min(30, Math.max(1, Math.round(daysParam))) : 7;
  const to = Math.floor(started / 1000);
  const from = to - days * 24 * 60 * 60;
  const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });

  try {
    /* 1. Every payment in the window, 100 a page, keeping captured Rs 49 ones. */
    const candidates: RzpPayment[] = [];
    let scanned = 0;
    let complete = true;
    for (let skip = 0; ; skip += 100) {
      if (Date.now() - started > TIME_BUDGET_MS / 2) {
        complete = false;
        break;
      }
      const page = (await razorpay.payments.all({ from, to, count: 100, skip })) as unknown as { items?: RzpPayment[] };
      const items = page.items ?? [];
      scanned += items.length;
      for (const p of items) {
        if (p.status === "captured" && p.order_id && RS49_AMOUNTS_PAISE.has(Number(p.amount))) candidates.push(p);
      }
      if (items.length < 100) break;
    }

    /* 2. Read each order and mark the lead paid, four at a time. */
    const byProduct: Record<Rs49Product, number> = { coach: 0, quiz: 0, start: 0 };
    const failed: Array<{ paymentId: string; product: Rs49Product; phoneEnd: string }> = [];
    let marked = 0;
    let otherOrders = 0;
    let next = 0;
    const orders = new Map<string, Rs49Order | null>();

    const worker = async () => {
      while (next < candidates.length) {
        if (Date.now() - started > TIME_BUDGET_MS) {
          complete = false;
          return;
        }
        const p = candidates[next++];
        const orderId = String(p.order_id);
        if (!orders.has(orderId)) orders.set(orderId, await fetchRs49Order(orderId).catch(() => null));
        const order = orders.get(orderId);
        if (!order) {
          otherOrders++;
          continue;
        }
        const ok = await markRs49Paid(order, p.id, { paidAt: Number(p.created_at) * 1000, withActivity: false });
        if (ok) {
          marked++;
          byProduct[order.product]++;
        } else {
          failed.push({ paymentId: p.id, product: order.product, phoneEnd: order.phone10.slice(-4) });
        }
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]);

    return NextResponse.json({
      success: true,
      days,
      scanned,
      rs49Payments: candidates.length,
      markedPaid: marked,
      byProduct,
      otherOrders,
      failed,
      complete,
    });
  } catch (error) {
    console.error("[sync-49] error:", error);
    return NextResponse.json({ success: false, error: "Could not read payments from Razorpay" }, { status: 500 });
  }
}
