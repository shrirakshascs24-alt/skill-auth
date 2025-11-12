// app/core/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAKe_lQYGn-A_7btwCifwwSJJBzuGlsu-E",
  authDomain: "skill-8a523.firebaseapp.com",
  projectId: "skill-8a523",
  storageBucket: "skill-8a523.firebasestorage.app",
  messagingSenderId: "236221717499",
  appId: "1:236221717499:web:06d9760dcb9510ecf4c95e",
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Export both app and auth so other files can use them
const auth = getAuth(app);

export { app, auth };
