import { createRazorpayOrder, createStripePaymentIntent } from '../src/services/payments';

jest.mock('firebase/functions', () => ({
  getFunctions: jest.fn(),
  httpsCallable: jest.fn(() => async () => ({ data: { id: 'order_123', clientSecret: 'cs_123' } })),
}));
jest.mock('firebase/app', () => ({ getApps: () => [{}] }));

it('creates Razorpay order', async () => {
  const res = await createRazorpayOrder(1000);
  expect(res).toBeTruthy();
});

it('creates Stripe payment intent', async () => {
  const res = await createStripePaymentIntent(1000, 'usd');
  expect(res.clientSecret).toBeTruthy();
});

