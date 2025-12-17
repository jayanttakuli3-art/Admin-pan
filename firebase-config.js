// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCihL7kiGiZ7aydAl4ITXFvNxm_UalZX3s",
  authDomain: "x-legend-pro.firebaseapp.com",
  databaseURL: "https://x-legend-pro-default-rtdb.firebaseio.com",
  projectId: "x-legend-pro",
  storageBucket: "x-legend-pro.firebasestorage.app",
  messagingSenderId: "631393278070",
  appId: "1:631393278070:web:a222c520ccc1edc3ff2757",
  measurementId: "G-T8GSJNGRP7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };