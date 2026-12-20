
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAzlBfNpAVxcaKOOIUQqqmKlme4-1TsgCw",
  authDomain: "chronoverse-bf838.firebaseapp.com",
  projectId: "chronoverse-bf838",
  storageBucket: "chronoverse-bf838.firebasestorage.app",
  messagingSenderId: "9735203951",
  appId: "1:9735203951:web:afb5469e6c30fcb260319a",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export default app;
