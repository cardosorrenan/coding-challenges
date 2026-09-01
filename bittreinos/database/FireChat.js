import firebase from "firebase";

import firebaseIniciado from '../database/FireApiKeys'

class Fire {
  constructor() {
    // this.init();
    this.observeAuth();
  } // 2.

  observeAuth = () =>
    firebase.auth().onAuthStateChanged(this.onAuthStateChanged);

  onAuthStateChanged = user => {
    if (!user) {
      try {
        // 4.
        firebase.auth().signInAnonymously();
      } catch ({ message }) {
        alert(message);
      }
    }
  };

  get ref() {
    return firebase.database().ref("messages");
  }

  get usersRef() {
    return firebase.database().ref("messages");
  }

  // init = () =>
  //   firebase.initializeApp({
  //     apiKey: "<FIREBASE_API_KEY>",
  //     authDomain: "bitworkout.firebaseapp.com",
  //     databaseURL: "https://bitworkout.firebaseio.com",
  //     projectId: "bitworkout",
  //     storageBucket: "bitworkout.appspot.com",
  //     messagingSenderId: "320012818624",
  //     appId: "1:320012818624:web:67522e524b54ac2b8b3525",
  //     measurementId: "G-4DRF9N60RE"
  //   });

  on = callback =>
    this.ref
      .limitToLast(20)
      .on("child_added", snapshot => callback(this.parse(snapshot))); // 3.

  onUser = callback => {
    this.usersRef.on("value", snapshot => {
      // console.log('onUser: ' + this.parseUsers(snapshot))
      callback(this.parseUsers(snapshot));
    });
  }; // 3.

  parse = snapshot => {
    // 1.
    const { timestamp: numberStamp, text, user } = snapshot.val();
    const { key: _id } = snapshot; // 2.
    const timestamp = new Date(numberStamp); // 3.
    const message = {
      _id,
      timestamp,
      text,
      user
    };

    return message;
  }; // 4.

  parseUsers = snapshot => {
    // 1.
    const { timestamp: numberStamp, text, user } = snapshot.val();
    const { key: _id } = snapshot; // 2.
    const timestamp = new Date(numberStamp); // 3.
    const message = {
      _id,
      timestamp,
      text,
      user
    };

    Object.keys(snapshot.val()).forEach(function (item) {
      console.log('item: ', + (snapshot.val()[item].user._id))
      console.log('snapshot.val()[item]: ' + (snapshot.val()[item].user.name))
    })
    // console.log('message: ' + Object.keys(snapshot.val()))

    return message;
  }; // 4.

  //message > id ,timestamp, text, user
  //user > message, id, timestamp, text

  off() {
    this.ref.off();
  }

  // 1.
  get uid() {
    return (firebase.auth().currentUser || {}).uid;
  } // 2.

  get timestamp() {
    return firebase.database.ServerValue.TIMESTAMP;
  }

  // 3.
  send = messages => {
    for (let i = 0; i < messages.length; i++) {
      const { text, user } = messages[i]; // 4.
      const message = {
        text,
        user,
        timestamp: this.timestamp
      };
      this.append(message);
    }
  }; // 5.
  append = message => this.ref.push(message);
}

Fire.shared = new Fire();
export default Fire;
