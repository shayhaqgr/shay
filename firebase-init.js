
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
  import { getAuth } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
  import { getFirestore } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-analytics.js";

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyC4lM6N5o0sq2A3Bu20MjtYs2SAkVdL-CI",
    authDomain: "billing-portal-2d63c.firebaseapp.com",
    projectId: "billing-portal-2d63c",
    storageBucket: "billing-portal-2d63c.firebasestorage.app",
    messagingSenderId: "801588973579",
    appId: "1:801588973579:web:0ea61f015fee76328f370e",
    measurementId: "G-G2DH6DZYRC"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);       // ✅ For login/logout/signup
  const db = getFirestore(app);    // ✅ For storing client data
  const analytics = getAnalytics(app);

  // 👉 Now you have `auth` and `db` ready to use in Step 2

