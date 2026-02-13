// ✅ firebase-config.js - يتحمل مرة واحدة ويخزن في الكاش
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';

const firebaseConfig = {
    apiKey: "AIzaSyCRmA384CjLw-pNdT8JiB5W5nXgpxw4LzY",
    authDomain: "zekry-a1cae.firebaseapp.com",
    projectId: "zekry-a1cae",
    storageBucket: "zekry-a1cae.appspot.com",
    messagingSenderId: "620374452382",
    appId: "1:620374452382:web:07c2fc5f3443276288f38f"
};

// ✅ تهيئة مرة واحدة فقط
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };