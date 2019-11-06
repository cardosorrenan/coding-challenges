import firebase from 'firebase'

var firebaseConfig = {
  apiKey: "<FIREBASE_API_KEY>",
  authDomain: "vanilla-js-a97af.firebaseapp.com",
  databaseURL: "https://vanilla-js-a97af.firebaseio.com",
  projectId: "vanilla-js-a97af",
  storageBucket: "gs://vanilla-js-a97af.appspot.com",
  messagingSenderId: "701180711785",
  appId: "1:701180711785:web:a955464f7a1b9f1ef863f8",
  measurementId: "G-B42WTQRHWH"
};
// Initialize Firebase
const Firebase = firebase.initializeApp(firebaseConfig);

export default Firebase;