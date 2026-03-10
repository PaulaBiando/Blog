import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyB4uD9HkerB923URPUPwq6CflaVboEzDXM",
    authDomain: "journalblog-102b7.firebaseapp.com",
    databaseURL: "https://journalblog-102b7-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "journalblog-102b7",
    storageBucket: "journalblog-102b7.firebasestorage.app",
    messagingSenderId: "190910873698",
    appId: "1:190910873698:web:c24517995bc59b2d13913b",
    measurementId: "G-PH1EQV1J9Y"
};

export const app = initializeApp(firebaseConfig);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
export const database = getDatabase(app);
export const auth = getAuth(app);
