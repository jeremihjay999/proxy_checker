import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, enableIndexedDbPersistence } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyDJSvjyORxwwMnx3E88IJK-tCfGVUVXpPg",
  authDomain: "proxygo-uk.firebaseapp.com",
  projectId: "proxygo-uk",
  storageBucket: "proxygo-uk.appspot.com",
  messagingSenderId: "178684646506",
  appId: "1:178684646506:web:5091167541983ac28a6613",
  measurementId: "G-7G57ET4WYC"
};

// Initialize Firebase only if it hasn't been initialized already
const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];
const db = getFirestore(app);

// Enable offline persistence if we're in a browser environment
if (typeof window !== 'undefined') {
  enableIndexedDbPersistence(db)
    .catch((err) => {
      if (err.code == 'failed-precondition') {
        console.log('Multiple tabs open, persistence can only be enabled in one tab at a time.');
      } else if (err.code == 'unimplemented') {
        console.log('The current browser doesn\'t support all of the features required to enable persistence');
      }
    });
}

const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export { db, analytics };

