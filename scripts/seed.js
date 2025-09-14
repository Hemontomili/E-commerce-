/*
  Seed Firestore with sample data using the Firebase Admin SDK.
  Usage:
    FIREBASE_SERVICE_ACCOUNT=/absolute/path/to/serviceAccount.json \
    FIREBASE_PROJECT_ID=your-project \
    node scripts/seed.js

  Note: Prefer running from repo root.
*/
const fs = require('fs');
const path = require('path');
const admin = require('firebase-admin');

function loadServiceAccount() {
  const svcPath = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!svcPath) {
    console.error('FIREBASE_SERVICE_ACCOUNT env var is required.');
    process.exit(1);
  }
  const resolved = path.isAbsolute(svcPath) ? svcPath : path.join(process.cwd(), svcPath);
  return require(resolved);
}

function initAdmin() {
  const serviceAccount = loadServiceAccount();
  const projectId = process.env.FIREBASE_PROJECT_ID || serviceAccount.project_id;
  if (!projectId) {
    console.error('FIREBASE_PROJECT_ID is required');
    process.exit(1);
  }
  if (admin.apps.length === 0) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      projectId,
    });
  }
}

function loadJson(file) {
  const p = path.join(__dirname, '..', 'seed', file);
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

async function seedCollection(collectionName, data, idField) {
  const db = admin.firestore();
  const batch = db.batch();
  data.forEach((item) => {
    const docId = item[idField] || item.id || db.collection(collectionName).doc().id;
    const ref = db.collection(collectionName).doc(docId);
    batch.set(ref, item, { merge: true });
  });
  await batch.commit();
  console.log(`Seeded ${data.length} docs into ${collectionName}`);
}

async function main() {
  initAdmin();
  const products = loadJson('products.json');
  const categories = loadJson('categories.json');
  const coupons = loadJson('coupons.json');
  const banners = loadJson('banners.json');
  const settings = loadJson('settings.json');

  await seedCollection('products', products, 'id');
  await seedCollection('categories', categories, 'id');
  await seedCollection('coupons', coupons, 'code');
  await seedCollection('banners', banners, 'id');
  await seedCollection('settings', [settings], 'id');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

