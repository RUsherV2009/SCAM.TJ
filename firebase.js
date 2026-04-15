// Exact config provided by the user
const firebaseConfig = {
  apiKey: "AIzaSyDqEgr-cmthpnfINZCeDmXfn-_bUF7mVPc",
  authDomain: "scam-tj.firebaseapp.com",
  projectId: "scam-tj",
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

console.log('%c✅ SCAM.TJ Firebase Auth initialized successfully', 'color:#22d3ee; font-family:monospace');