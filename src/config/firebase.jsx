import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBjKoaUj6ljWZmdOGVBvhxlgOoscMhWnHM",
  authDomain: "hackathone-c5bc8.firebaseapp.com",
  projectId: "hackathone-c5bc8",
  storageBucket: "hackathone-c5bc8.firebasestorage.app",
  messagingSenderId: "735905331994",
  appId: "1:735905331994:web:6cb543c81a53eb4faf8aa3",
  measurementId: "G-C26GDV8KK6"
};


const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);