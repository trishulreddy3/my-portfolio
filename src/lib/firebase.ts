import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBVxyUD_9gt_meg02yI_Ra90tF4iiVeueU",
  authDomain: "portfolio-5bea8.firebaseapp.com",
  projectId: "portfolio-5bea8",
  storageBucket: "portfolio-5bea8.firebasestorage.app",
  messagingSenderId: "517619586920",
  appId: "1:517619586920:web:acd900c08990ebc422a8dd",
  measurementId: "G-E7PMWE97S4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const db = getFirestore(app);
export default app;