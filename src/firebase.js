// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCyn5HJH1Jki70v7BBMKjPEXH0WHQULUrs",
  authDomain: "reactexam-91130.firebaseapp.com",
  databaseURL: "https://reactexam-91130-default-rtdb.firebaseio.com",
  projectId: "reactexam-91130",
  storageBucket: "reactexam-91130.firebasestorage.app",
  messagingSenderId: "583704690385",
  appId: "1:583704690385:web:a9f647e046c7c55a83cff0",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
