import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));

  // Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCZTikjoJkEt3PEDrmvcxvsCsv6oMC7Zx0",
  authDomain: "peer-biro.firebaseapp.com",
  projectId: "peer-biro",
  storageBucket: "peer-biro.firebasestorage.app",
  messagingSenderId: "499459379409",
  appId: "1:499459379409:web:ce2a08c1e3c620f22335f0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);