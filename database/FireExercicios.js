/******** CRUD DE EXERCICIOS *******************/
/******** COM UPLOAD DOS GIFS PARA O FIREBASE  */

import firebase from './FireApiKeys';

function cadastraExercicio(gifUrl, name, description){
    var exercicio = {
        name: name,
        description: description,
        gifUrl: gifUrl
    }

    firebase.database().ref('exercicios/').set(exercicio)
}