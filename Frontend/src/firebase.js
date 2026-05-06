import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getMessaging, isSupported } from "firebase/messaging";

export const firebaseConfig = {
  apiKey: "AIzaSyC7235Xpzx_O4KVBnsRHMXHRnCty6fVvqA",
  authDomain: "brainbyte-e692f.firebaseapp.com",
  projectId: "brainbyte-e692f",
  storageBucket: "brainbyte-e692f.firebasestorage.app",
  messagingSenderId: "664462606969",
  appId: "1:664462606969:web:b65465737321ccb18acaa8",
  measurementId: "G-10TPKN51WR"
};

const app = initializeApp(firebaseConfig);

let analyticsInstance = null;

if (typeof window !== "undefined") {
  try {
    analyticsInstance = getAnalytics(app);
  } catch (error) {
    analyticsInstance = null;
  }
}

export const analytics = analyticsInstance;

export async function getFirebaseMessaging() {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const supported = await isSupported();
    return supported ? getMessaging(app) : null;
  } catch (error) {
    return null;
  }
}

export default app;
