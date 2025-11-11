
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import {getAuth} from "firebase/auth";
const app = initializeApp({
  apiKey: "AIzaSyDZT8P0050KyRxkvJaLD88BPWMGp5ZK6ug",
  authDomain: "skill-lab-b49d7.firebaseapp.com",
  projectId: "skill-lab-b49d7",
});

export const db = getFirestore(app);
export const auth= getAuth(app);