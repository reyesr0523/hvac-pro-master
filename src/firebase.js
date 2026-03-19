import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDxeHCZ6czxQ6ZZQTzfV2pRLYn9j5HFFZ0",
  authDomain: "hvac-pro-master.firebaseapp.com",
  projectId: "hvac-pro-master",
  storageBucket: "hvac-pro-master.firebasestorage.app",
  messagingSenderId: "765930285960",
  appId: "1:765930285960:web:591c8ce7b88067667b283d"
};

// Inicializamos Firebase
const app = initializeApp(firebaseConfig);

// Inicializamos y exportamos la base de datos para usarla en tus componentes de React
export const db = getFirestore(app);
