
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyD79DF8gr9CjB9GX1v9xHQBYwAPRMJHyEY",
  authDomain: "nool-to-knowledge.firebaseapp.com",
  projectId: "nool-to-knowledge",
  storageBucket: "nool-to-knowledge.firebasestorage.app",
  messagingSenderId: "310882896683",
  appId: "1:310882896683:web:f93fcba2b1f5b1e79f136e",
  measurementId: "G-BTQ4PMWM1J"
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)

export default app
