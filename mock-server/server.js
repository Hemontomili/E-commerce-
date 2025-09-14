import express from 'express';
import bodyParser from 'body-parser';

const app = express();
app.use(bodyParser.json());

app.get('/', (_, res) => res.send('Mock server running'));

// Example webhook endpoints (Razorpay/Stripe)
app.post('/webhook/razorpay', (req, res) => {
  console.log('Razorpay webhook:', req.body);
  res.status(200).send('ok');
});

app.post('/webhook/stripe', (req, res) => {
  console.log('Stripe webhook:', req.body);
  res.status(200).send('ok');
});

const port = process.env.PORT || 4001;
app.listen(port, () => console.log(`Mock server on http://localhost:${port}`));

