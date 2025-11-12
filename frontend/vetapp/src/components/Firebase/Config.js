
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getStorage} from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBZwUkaP9IOG_t6xZJQYR3fYnFzxbiaHlQ",
  authDomain: "sept-project-20445.firebaseapp.com",
  projectId: "sept-project-20445",
  storageBucket: "sept-project-20445.appspot.com",
  messagingSenderId: "814932215006",
  appId: "1:814932215006:web:737f08a1798fb02b76ee4f",
  measurementId: "G-5S81QWFW46"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const imageDb = getStorage(app);