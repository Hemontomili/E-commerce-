import * as functions from 'firebase-functions';
import admin from 'firebase-admin';
import Razorpay from 'razorpay';
import Stripe from 'stripe';
export * from './stripeWebhook';

if (!admin.apps.length) {
  admin.initializeApp();
}

const db = admin.firestore();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID as string,
  key_secret: process.env.RAZORPAY_KEY_SECRET as string,
});

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, { apiVersion: '2024-06-20' });

export const createRazorpayOrder = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Auth required');
  const amount = data.amount as number; // in paise
  const receipt = `rcpt_${Date.now()}`;
  const order = await razorpay.orders.create({ amount, currency: 'INR', receipt });
  return order;
});

export const stripeCreatePaymentIntent = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Auth required');
  const amount = data.amount as number; // in smallest currency unit
  const currency = (data.currency as string) || 'usd';
  const pi = await stripe.paymentIntents.create({ amount, currency, automatic_payment_methods: { enabled: true } });
  return { clientSecret: pi.client_secret };
});

export const onOrderStatusUpdate = functions.firestore
  .document('orders/{orderId}')
  .onUpdate(async (change, context) => {
    const before = change.before.data();
    const after = change.after.data();
    if (before.status !== after.status) {
      // push notification example: write to notifications collection
      await db.collection('notifications').add({
        userId: after.userId,
        title: 'Order Update',
        body: `Your order is now ${after.status}`,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });
    }
  });

export const sendExpoPush = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'Auth required');
  const { expoPushToken, title, body } = data as { expoPushToken: string; title: string; body: string };
  const res = await fetch('https://exp.host/--/api/v2/push/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ to: expoPushToken, title, body }),
  });
  return { ok: res.ok };
});

