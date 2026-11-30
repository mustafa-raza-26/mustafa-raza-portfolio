import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const app = initializeApp({
  apiKey: "AIzaSyCdH9Qt-ni75AKgvREFm7IDMRKEZ82iN3I",
  authDomain: "portfolio-70d7b.firebaseapp.com",
  projectId: "portfolio-70d7b",
  storageBucket: "portfolio-70d7b.firebasestorage.app",
  messagingSenderId: "1039930257944",
  appId: "1:1039930257944:web:0fe9cde39e115b4561096d"
})

export const db = getFirestore(app)
export const auth = getAuth(app)
