import { getFunctions, httpsCallable } from 'firebase/functions';
import { initializeApp, getApps } from 'firebase/app';

export async function createRazorpayOrder(amountPaise: number) {
  const app = getApps()[0];
  const fn = httpsCallable<any, any>(getFunctions(app), 'createRazorpayOrder');
  const res = await fn({ amount: amountPaise });
  return res.data;
}

export async function createStripePaymentIntent(amount: number, currency = 'usd') {
  const app = getApps()[0];
  const fn = httpsCallable<any, any>(getFunctions(app), 'stripeCreatePaymentIntent');
  const res = await fn({ amount, currency });
  return res.data as { clientSecret: string };
}

