export const runtime = 'nodejs';

/* Verifies a Rs 49 GLP-1 doctor consultation payment (/start/checkout) and
   marks the lead paid in TeleCRM. The order is read back from Razorpay, so
   the amount, source and lead details come from the order (set in
   create-order), not from the browser.

   The TeleCRM update lives in lib/rs49-crm.ts, shared with the Razorpay
   webhook, which marks the lead paid when this route never runs (UPI approved
   after Checkout timed out, or the tab closed while the buyer was paying). */

import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { fetchRs49Order, markRs49Paid } from '@/lib/rs49-crm';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = body as {
      razorpayOrderId: string;
      razorpayPaymentId: string;
      razorpaySignature: string;
    };

    if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
      return NextResponse.json({ error: 'Missing payment verification fields' }, { status: 400 });
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      return NextResponse.json({ error: 'Payment gateway not configured' }, { status: 500 });
    }

    const expectedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest('hex');

    if (expectedSignature !== razorpaySignature) {
      return NextResponse.json({ error: 'Payment verification failed' }, { status: 400 });
    }

    const order = await fetchRs49Order(razorpayOrderId);
    if (!order || order.product !== 'start') {
      return NextResponse.json({ error: 'This payment does not match a doctor consultation booking' }, { status: 400 });
    }

    await markRs49Paid(order, razorpayPaymentId, { paidAt: Date.now(), withActivity: false });

    return NextResponse.json({ success: true, message: 'Payment verified' });
  } catch (error: any) {
    console.error('Start verify error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
