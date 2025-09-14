import { initializeApp, getApps } from 'firebase/app';
import { getAuth, GoogleAuthProvider, RecaptchaVerifier } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

let initialized = false;

export function initializeFirebase() {
  if (initialized) return;
  const firebaseConfig = {
    apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
    measurementId: process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID,
  } as const;

  if (!getApps().length) {
    initializeApp(firebaseConfig);
  }
  initialized = true;
}

export const auth = () => getAuth();
export const db = () => getFirestore();
export const storage = () => getStorage();
export const googleProvider = new GoogleAuthProvider();
export const createRecaptcha = (containerId: string) =>
  new RecaptchaVerifier(auth(), containerId, { size: 'invisible' });

