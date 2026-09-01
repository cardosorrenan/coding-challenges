/************************ CRUD DE ALUNOS FIREBASE */

// var firebase = require("firebase");
// firebase.initializeApp({
//   databaseURL: "https://vanilla-js-a97af.firebaseio.com/"
// });

import firebase from '../database/FireApiKeys'
var dbRef = firebase.database().ref("alunos");
// console.log(dbRef);


// pega os dados de um user pelo id dele no banco
function getUSers() {
  dbRef.once("value", snap => {
    console.log(snap.val());
  });
}

// getUSers();


//adiciona um novo usuario gerando um id automaticamente para ele
function addUser(age, email, name) {
  var newUser = {
    age: age,
    email: email,
    name: name
  };

  dbRef.push(newUser, function() {
    console.log("data has been inserted");
  });
}

// addUser(26, "bitanalises@gmail.com", "lima");
// addUser(27, "bits@gmail.com", "alves de lima");
// addUser(28, "analises@gmail.com", "italo alves");
// addUser(29, "bits@gmail.com", "alves");

//edita um usuario apagando todas as informações dele e salvando as novas
function editUser(key, age, email, name) {
    firebase.database().ref('alunos/' + key).set({
        name: name,
        age: age,
        email: email
    })
}

//editUser("-Lsrrn1KdNQqh2QYPolj", 90, "alves@italo.com", "italo");


function deleteAluno(key) {
  firebase.database().ref("alunos/" + key).remove().then(console.log("removido"))
}

// deleteAluno('-Lsrrn1ThUYDVJPjBHGA')