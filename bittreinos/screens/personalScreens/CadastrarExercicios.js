import React, { Component } from "react";
import {
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
  Dimensions,
  Image
} from "react-native";

import * as ImagePicker from "expo-image-picker";
import * as Colors from "../../assets/colors/colors";
import window from "../../constants/Layout";
import { withNavigation } from "react-navigation";
import firebase from "../../database/FireApiKeys";
// import { Image } from "react-native-elements";
import { NavigationEvents } from "react-navigation";
import { Ionicons } from "@expo/vector-icons";
import Modal from "react-native-modal";

const storage = firebase.storage();
const database = firebase.database();

// onChooseImagePress = async () => {
//   let result = await ImagePicker.launchImageLibraryAsync();

//   if (!result.cancelled) {
//     console.log(result.uri);
//     this.uploadImage(result.uri, "ovo")
//       .then(() => {
//         console.log("Success");
//       })
//       .catch(error => {
//         console.log(error);
//       });
//   }
// };

class CadastrarExercicios extends Component {
  constructor(props) {
    super(props);
    this.state = {
      gifUrlLocal: this.props.navigation.state.params.exercicioGif,
      gifUrlFirebase: "",
      progressoUpload: "gif",
      exercicioNome: this.props.navigation.state.params.exercicioNome,
      exercicioKey: this.props.navigation.state.params.exercicioKey,
      exercicioDesc: this.props.navigation.state.params.exercicioDesc,
      modalVisibility: false,
      isAddNew: this.props.navigation.state.params.isAddNew
    };

    this.uploadImage = this.uploadImage.bind(this);
  }

  static navigationOptions = {
    title: "Dados do Exercício",
    headerStyle: {
      backgroundColor: Colors.verdeNeon
    },
    headerTintColor: Colors.preto,
    headerTitleStyle: {
      fontWeight: "200",
      fontFamily: "noto-sans",
      color: Colors.preto,
      fontSize: 18
    }
  };

  uploadImage = async (uri, imageName) => {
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

          this.set;
          this.setState({
            gifUrlFirebase: "",
            modalVisibility: true,
            progressoUpload: progress.toFixed(2) + "%"
          });
        },
        error => {
          // Handle unsuccessful uploads
        },
        () => {
          if (this.state.isAddNew) {
            storage
              .ref()
              .child("gifs/" + imageName)
              .getDownloadURL()
              .then(downloadURL => {
                console.log("File available at", downloadURL);
                this.setState({ gifUrlFirebase: downloadURL });

                // if(this.state.exercicioNome & this.state.exercicioDesc & this.state.gifUrlFirebase){
                var exercicio = {
                  nome: this.state.exercicioNome,
                  desc: this.state.exercicioDesc,
                  gif: this.state.gifUrlFirebase
                };
                database.ref("exercicios/").push(exercicio);
                console.log("salvo: " + exercicio);

                this.setState({
                  modalVisibility: false
                });
                this.props.navigation.goBack();
              });
          } else {
            storage
              .ref()
              .child("gifs/" + imageName)
              .getDownloadURL()
              .then(downloadURL => {
                console.log("File available at", downloadURL);
                this.setState({ gifUrlFirebase: downloadURL });

                var exercicio = {
                  nome: this.state.exercicioNome,
                  desc: this.state.exercicioDesc,
                  gif: this.state.gifUrlFirebase
                };
                console.log(
                  "this.state.exercicioKey: " + this.state.exercicioKey
                );
                database.ref("exercicios/" + this.state.exercicioKey).remove();
                storage.ref("gifs/" + this.state.exercicioNome);
                var key = database.ref("exercicios/").push(exercicio).key;
                console.log("salvo: " + key);

                this.setState({
                  modalVisibility: false
                });

                console.log(
                  "this.state.gifUrlFirebase: " + this.state.gifUrlFirebase
                );

                this.props.navigation.goBack();
              });
          }
        }
      );
  };

  render() {
    return (
      <ScrollView style={styles.scroll}>
        <View style={styles.container}>
          {/* {this.state.gifUrlLocal ? ( */}
          <View style={{ justifyContent: "flex-start" }}>
            <Text style={styles.headerText}>Nome do Exercício</Text>
          </View>

          <View style={{ flexDirection: "row" }}>
            <TextInput
              style={styles.txtInput}
              placeholder={"Nome do exercício..."}
              onChangeText={text => this.setState({ exercicioNome: text })}
            >
              {this.state.exercicioNome ? this.state.exercicioNome : null}
            </TextInput>

            {/* {this.state.exercicioNome ? (
              
            ) : null} */}
          </View>

          <View style={{ justifyContent: "flex-start" }}>
            <Text style={styles.headerText}>Descrição do Exercício</Text>
          </View>
          <TextInput
            style={styles.txtDesc}
            underlineColorAndroid="transparent"
            placeholder={"Faça uma descrição..."}
            numberOfLines={10}
            multiline={true}
            onChangeText={text => this.setState({ exercicioDesc: text })}
          >
            {this.state.exercicioDesc ? this.state.exercicioDesc : null}
          </TextInput>
          <View style={{ justifyContent: "flex-start" }}>
            <Text style={styles.headerText}>Demonstração</Text>
          </View>
          {/* {this.state.isAddNew ? ( */}
            <TouchableOpacity
              style={styles.btnGif}
              //onPress={() => ImagePicker.launchImageLibraryAsync(ImagePicker.MediaTypeOptions.Images) onChooseImagePress()}
              onPress={async () => {
                // let result = await ImagePicker.launchCameraAsync();
                let result = await ImagePicker.launchImageLibraryAsync({
                  mediaTypes: ImagePicker.MediaTypeOptions.Images,
                  aspect: [4, 3],
                  quality: undefined
                });

                if (!result.cancelled) {
                  console.log(result.uri);
                  this.setState({
                    gifUrlLocal: result.uri
                  });
                }
              }}
            >
              <Text style={styles.btnTxt}> Selecione o GIF </Text>
            </TouchableOpacity>
          {/* ) : null} */}

          {this.state.gifUrlLocal ? (
            <Image
              source={{
                uri: this.state.gifUrlLocal
              }}
              style={styles.gif}
            />
          ) : (
            <Image
              source={{
                uri: "https://facebook.github.io/react-native/img/tiny_logo.png"
              }}
              style={styles.gif}
              resizeMode={"center"}
            />
          )}
        </View>

        <View style={styles.btnContainer}>
          <TouchableOpacity
            style={styles.btnActions}
            onPress={() => this.props.navigation.goBack()}
          >
            <Text style={styles.btnTxtActions}> Cancelar </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.btnActions}
            onPress={() => {
              this.uploadImage(
                this.state.gifUrlLocal,
                this.state.exercicioNome
              );
            }}
          >
            <Text style={styles.btnTxtActions}> Salvar </Text>
          </TouchableOpacity>
        </View>


        <Modal isVisible={this.state.modalVisibility}>
          <View style={styles.modal}>
            <Text>Salvando: {this.state.progressoUpload}</Text>
          </View>
        </Modal>
      </ScrollView>

    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.verdeEscuro,
    // justifyContent: "space-around",
    alignItems: "center",
    width: window.window.width
  },

  modal: {
    height: 200,
    width: 200,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fafafa",
    borderColor: Colors.verdeEscuro,
    borderRadius: 10,
    alignSelf: "center"
  },

  scroll: {
    backgroundColor: Colors.verdeEscuro
  },

  iconTrash: {
    marginLeft: 10
  },

  btnGif: {
    backgroundColor: "#81994F",
    borderStyle: "dotted",
    borderWidth: 3,
    width: Dimensions.get("window").width / 1.2,
    height: 50,
    borderRadius: 10,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderColor: Colors.branco,
    marginTop: 10,
    marginBottom: 15,
    shadowOffset: { width: 0, height: 10 },
    shadowColor: "rgba(0, 0, 0, 0.25)",
    shadowOpacity: 1.0
  },

  headerText: {
    color: Colors.branco,
    fontWeight: "bold",
    fontSize: 16,
    fontFamily: "maven-pro",
    marginTop: 25,
    marginBottom: 5,
    marginLeft: -10,
    width: Dimensions.get("window").width / 1.3
  },

  btnActions: {
    backgroundColor: Colors.vermelhoPanoDePrato,
    width: window.window.width / 3,
    height: 50,
    borderRadius: 10,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    elevation: 15,
    shadowOffset: { width: 0, height: 10 },
    shadowColor: "rgba(0, 0, 0, 0.4)",
    shadowOpacity: 1.0
  },

  btnTxt: {
    color: Colors.branco,
    fontFamily: "open-sans",
    fontSize: 20,
    textAlign: "center"
  },

  btnTxtActions: {
    color: Colors.branco,
    fontFamily: "open-sans",
    fontSize: 16,
    textAlign: "center"
  },

  txtInput: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.cinzaEscuro,
    height: 50,
    width: "85%",
    fontSize: 14,
    borderRadius: 5,
    backgroundColor: Colors.branco,
    paddingLeft: 15,
    fontFamily: "open-sans",
    elevation: 10,
    shadowOffset: { width: 0, height: 10 },
    shadowColor: "rgba(0, 0, 0, 0.25)",
    shadowOpacity: 1.0
  },

  txtDesc: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.cinzaEscuro,
    height: 150,
    width: "85%",
    fontSize: 14,
    borderRadius: 5,
    backgroundColor: Colors.branco,
    paddingLeft: 15,
    fontFamily: "open-sans",
    // paddingBottom: 100,
    elevation: 10,
    shadowOffset: { width: 0, height: 10 },
    shadowColor: "rgba(0, 0, 0, 0.25)",
    shadowOpacity: 1.0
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
    height: window.window.height * 0.4,
    width: window.window.width * 0.85,
    borderRadius: 10
    // marginBottom: 15,
    // // elevation: 15,
    // shadowOffset: { width: 0, height: 10 },
    // shadowColor: "rgba(255, 255, 255, 0.5)",
    // shadowOpacity: 1.0,
    // alignSelf: "center",
    // marginTop: 20,
    // marginBottom: 20,
  },

  btnContainer: {
    width: window.window.width,
    flexDirection: "row",
    height: window.window.height * 0.15,
    justifyContent: "space-around"
  }
});

export default withNavigation(CadastrarExercicios);
