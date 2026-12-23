
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";

import {
  getAuth
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

import {
  getDatabase
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyBevVoEWn5csEPFOpnIjTMoTYf6ToUoksM",
  authDomain: "locifer-access1-5bb33.firebaseapp.com",
  projectId: "locifer-access1-5bb33",
  storageBucket: "locifer-access1-5bb33.firebasestorage.app",
  messagingSenderId: "1023627423647",
  appId: "1:1023627423647:web:25da71dcc3ac7e2c3757aa",
  databaseURL: "https://locifer-access1-5bb33-default-rtdb.asia-southeast1.firebasedatabase.app"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Authentication
export const auth = getAuth(app);

// Realtime Database
export const db = getDatabase(app);

// Export app
export default app;
