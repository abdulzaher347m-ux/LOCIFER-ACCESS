
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBevVoEWn5csEPFOpnIjTMoTYf6ToUoksM",
  authDomain: "locifer-access1-5bb33.firebaseapp.com",
  projectId: "locifer-access1-5bb33",
  storageBucket: "locifer-access1-5bb33.firebasestorage.app",
  messagingSenderId: "1023627423647",
  appId: "1:1023627423647:web:25da71dcc3ac7e2c3757aa"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
