// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyAgXSTAyAfsnExuem_vcpyEsjmZXnGEjgo",
  authDomain: "todoapp-13f26.firebaseapp.com",
  databaseURL: "https://todoapp-13f26-default-rtdb.firebaseio.com",
  projectId: "todoapp-13f26",
  storageBucket: "todoapp-13f26.firebasestorage.app",
  messagingSenderId: "320901409787",
  appId: "1:320901409787:web:a4133cab13bdbb0192f95e"
};

// Initialize Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

window.firebaseAuth = firebase.auth();
window.firebaseDB = firebase.database();
