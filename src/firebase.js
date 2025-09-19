// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut}from"firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB0JsR4aqqoCtaWk5SDtRw_rftNBs9CC5o",
  authDomain: "netflix-clone-f2b28.firebaseapp.com",
  projectId: "netflix-clone-f2b28",
  storageBucket: "netflix-clone-f2b28.firebasestorage.app",
  messagingSenderId: "183851903532",
  appId: "1:183851903532:web:9b4d96d1078bf2a6403f89",
  measurementId: "G-BWTYXD7JDR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth=getAuth(app);
const db=getFirestore(app);
console.log(auth.currentUser);
const signup= async(name,email,password)=>{
try {
  const res=await createUserWithEmailAndPassword(auth,email,password);
  const user=res.user;
  await addDoc(collection(db,"user",{
    uid:user.uid,
    name,
    authProvider:"local",
    email,
  }))

} catch (error) {
  console.log(error);
  toast.error(error.code.split('/')[1].split('-').join(' '));
}
}
const login =async(email,password)=>{
  try {
    await signInWithEmailAndPassword(auth,email,password);
  } catch (error) {
    console.log("error");
    toast.error(error.code.split('/')[1].split('-').join(' '));
  }
}
const logout=()=>{
  console.log("logoutcalled");
  signOut(auth);
}
export {auth,db,login,signup,logout}