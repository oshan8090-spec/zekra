// ✅ loader.js - تحميل Firebase مرة واحدة فقط
let firebaseApp = null;
let firebaseAuth = null;
let firestoreDb = null;

export async function initFirebase() {
    if (firebaseApp) {
        return { app: firebaseApp, auth: firebaseAuth, db: firestoreDb };
    }

    try {
        // ✅ استيراد Firebase مرة واحدة فقط
        const { initializeApp } = await import('https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js');
        const { getAuth } = await import('https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js');
        const { getFirestore } = await import('https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js');

        const firebaseConfig = {
            apiKey: "AIzaSyCRmA384CjLw-pNdT8JiB5W5nXgpxw4LzY",
            authDomain: "zekry-a1cae.firebaseapp.com",
            projectId: "zekry-a1cae",
            storageBucket: "zekry-a1cae.appspot.com",
            messagingSenderId: "620374452382",
            appId: "1:620374452382:web:07c2fc5f3443276288f38f"
        };

        firebaseApp = initializeApp(firebaseConfig);
        firebaseAuth = getAuth(firebaseApp);
        firestoreDb = getFirestore(firebaseApp);

        console.log('✅ Firebase initialized once');
        
        return { 
            app: firebaseApp, 
            auth: firebaseAuth, 
            db: firestoreDb 
        };
    } catch (error) {
        console.error('❌ Firebase init error:', error);
        throw error;
    }
}

// ✅ تخزين بيانات الزوجين في localStorage للسرعة
export function cacheCoupleData(coupleId, data) {
    try {
        localStorage.setItem(`couple_${coupleId}`, JSON.stringify({
            ...data,
            cachedAt: Date.now()
        }));
    } catch (e) {
        console.warn('Cache failed:', e);
    }
}

// ✅ جلب بيانات الزوجين من الكاش
export function getCachedCoupleData(coupleId) {
    try {
        const cached = localStorage.getItem(`couple_${coupleId}`);
        if (cached) {
            const data = JSON.parse(cached);
            // الكاش صالح لمدة 5 دقائق
            if (Date.now() - data.cachedAt < 5 * 60 * 1000) {
                return data;
            }
        }
    } catch (e) {}
    return null;
}