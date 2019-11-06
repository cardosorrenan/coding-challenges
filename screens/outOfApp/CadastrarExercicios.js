import React, { Component } from "react";
import {
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  ScrollView
} from "react-native";

import * as ImagePicker from "expo-image-picker";
import * as Colors from "../../assets/colors/colors";
import window from "../../constants/Layout";

import firebase from "../../database/FireApiKeys";
import { Image } from "react-native-elements";

const storage = firebase.storage();

var progresso;

onChooseImagePress = async () => {
  // let result = await ImagePicker.launchCameraAsync();
  let result = await ImagePicker.launchImageLibraryAsync();

  if (!result.cancelled) {
    console.log(result.uri);
    this.uploadImage(result.uri, "ovo")
      .then(() => {
        console.log("Success");
      })
      .catch(error => {
        console.log(error);
      });
  }
};

export default class CadastrarExercicios extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "",
      description: "",
      gifUrlLocal: "",
      gifUrlFirebase: "",
      sucesso: "gif aqui"
    };

    this.uploadImage = this.uploadImage.bind(this);
  }

  uploadImage = async (uri, imageName, sucesso) => {
    // var sucesso = this.state.sucesso

    const response = await fetch(uri);
    const blob = await response.blob();

    storage
      .ref()
      .child("gifs/" + imageName)
      .put(blob)
      .on(
        "state_changed",
        snapshot => {
          // Observe state change events such as progress, pause, and resume
          // Get task progress, including the number of bytes uploaded and the total number of bytes to be uploaded
          var progress =
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          // console.log("Upload is " + progress.toFixed(2) + "% done");
          // progresso = "Upload is " + progress.toFixed(2) + "% done";

          this.setState({ gifUrlFirebase: "" });
          this.setState({
            sucesso: "Upload is " + progress.toFixed(2) + "% done"
          });

          // switch (snapshot.state) {
          //   case firebase.storage.TaskState.paused: // or 'paused'
          //     console.log("Upload is paused");
          //     break;
          //   case firebase.storage.TaskState.running: // or 'running'
          //     console.log("Upload is running");
          //     break;
          // }
        },
        error => {
          // Handle unsuccessful uploads
        },
        () => {
          // Handle successful uploads on complete
          // For instance, get the download URL: https://firebasestorage.googleapis.com/...
          storage
            .ref()
            .child("gifs/" + imageName)
            .getDownloadURL()
            .then(downloadURL => {
              console.log("File available at", downloadURL);
              this.setState({ gifUrlFirebase: downloadURL });
            });
        }
      );
  };

  render() {
    return (
      <View style={styles.container}>
        {/* {this.state.gifUrlLocal ? ( */}
        <ScrollView style={styles.container}>
          <View style={{ flexDirection: "column" }}>
            {/* {this.state.gifUrlFirebase ? ( */}
            {/* <Text>{this.state.gifUrlFirebase}</Text> */}
            {/* ) : null} */}
          </View>
          {/* ) : null} */}

          <TouchableOpacity
            style={styles.btnGif}
            // onPress={() =>
            // ImagePicker.launchImageLibraryAsync(
            //   ImagePicker.MediaTypeOptions.Images
            // )
            // onChooseImagePress()

            onPress={async () => {
              // let result = await ImagePicker.launchCameraAsync();
              let result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.All,
                aspect: [4, 3],
                quality: undefined
              });

              if (!result.cancelled) {
                console.log(result.uri);
                this.setState({
                  gifUrlLocal: result.uri
                });
                this.uploadImage(result.uri, "ovo", this.state.sucesso);
              }
            }}
          >
            <Text style={styles.btnTxt}> Selecione o GIF </Text>
          </TouchableOpacity>

          <View style={styles.textAreaContainer}>
            <Text>Nome do Exercício</Text>
            <TextInput
              style={styles.txtInput}
              placeholder={"   Nome do exercício"}
              value={this.state.name}
              onChangeText={text => this.setState({ name: text })}
            />
          </View>

          <View style={styles.textAreaContainer}>
            <Text>Descrição do Exercício</Text>
            <TextInput
              style={styles.textArea}
              underlineColorAndroid="transparent"
              numberOfLines={10}
              multiline={true}
              value={this.state.description}
              onChangeText={text => this.setState({ description: text })}
            />
          </View>

          {this.state.gifUrlLocal ? (
            <Image
              source={{ uri: this.state.gifUrlLocal }}
              style={styles.gif}
            />
          ) : null}
          <Text style={{alignSelf: 'center'}} >{this.state.sucesso}</Text>
        </ScrollView>

        <View style={styles.btnContainer}>
          <TouchableOpacity style={styles.btnActions}>
            <Text style={styles.btnTxtActions}> Cancelar </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnActions}>
            <Text style={styles.btnTxtActions}> Salvar </Text>
          </TouchableOpacity>
        </View>
        <KeyboardAvoidingView behavior="padding" enabled />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.branco,
    marginBottom: 30
    // justifyContent: "space-around",
    // alignItems: "center",
  },
  btnGif: {
    backgroundColor: Colors.branco,
    borderStyle: "dotted",
    borderWidth: 2,
    width: window.window.width - 50,
    height: 50,
    borderRadius: 10,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderColor: Colors.verdeEscuro,
    marginTop: 20,
    marginBottom: 20
  },
  btnActions: {
    backgroundColor: Colors.verdeEscuro,
    width: window.window.width / 3,
    height: 50,
    borderRadius: 10,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center"
    // marginBottom: 30
  },
  btnTxt: {
    color: Colors.verdeEscuro,
    fontSize: 20,
    textAlign: "center"
  },
  btnTxtActions: {
    color: Colors.branco,
    fontSize: 20,
    textAlign: "center"
  },
  txtInput: {
    borderWidth: 2,
    width: window.window.width - 50,
    height: 50,
    borderRadius: 10,
    borderColor: Colors.verdeEscuro,
    marginTop: 20,
    marginBottom: 20,
    alignSelf: "center"
  },
  txtDesc: {
    borderWidth: 2,
    width: window.window.width - 50,
    height: 250,
    borderRadius: 10,
    borderColor: Colors.verdeEscuro,
    marginTop: 20,
    marginBottom: 20,
    alignSelf: "center"
  },
  textAreaContainer: {
    width: window.window.width - 50,
    alignSelf: "center"
  },
  textArea: {
    borderColor: Colors.verdeEscuro,
    borderWidth: 2,
    borderRadius: 10,
    padding: 5,
    height: 150,
    justifyContent: "flex-start",
    marginTop: 5
  },
  gif: {
    width: window.window.width - 50,
    height: 250,
    resizeMode: "cover",
    borderRadius: 5,
    marginTop: 30,
    // marginBottom: 30,
    alignSelf: "center"
  },
  btnContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: window.window.width
  }
});
