import React, { Component } from "react";
import {
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
  Dimensions,
  Image,
  StatusBar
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

onChooseImagePress = async () => {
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

class CadastrarExercicios extends Component {
  constructor(props) {
    super(props);
    this.state = {
      gifUrlLocal: this.props.navigation.state.params.exercicioGif,
      gifUrlFirebase: "",
      exercicioNome: this.props.navigation.state.params.exercicioNome,
      exercicioKey: this.props.navigation.state.params.exercicioKey,
      exercicioDesc: this.props.navigation.state.params.exercicioDesc,
      modalVisibility: false
    };
  }

  static navigationOptions = {
    title: "Dados do Exercício",
    headerStyle: {
      backgroundColor: Colors.verdeNeon
    },
    headerTintColor: Colors.branco,
    headerTitleStyle: {
      fontWeight: "bold",
      fontFamily: "noto-sans",
      color: Colors.branco,
      fontSize: 18
    }
  };

  render() {
    return (
      <ScrollView style={styles.scroll}>
      <StatusBar translucent backgroundColor={Colors.verdeNeon} />
        <View style={styles.container}>
          {/* {this.state.gifUrlLocal ? ( */}

          <View style={{ justifyContent: "flex-start" }}>
            <Text style={styles.headerText}>Exercício:</Text>
          </View>

          <View style={{ flexDirection: "row" }}>
            <Text
              style={styles.txtNome}
              // placeholder={"Nome do exercício..."}
              // onChangeText={text => this.setState({ exercicioNome: text })}
            >
              {this.state.exercicioNome ? this.state.exercicioNome : null}
            </Text>
          </View>

          <View style={styles.txtDesc}>
            <Text style={{fontSize: 16, paddingBotton: 15}}>Descrição: </Text>

            <Text
              // style={styles.txtDesc}
              // underlineColorAndroid="transparent"
              // placeholder={"Faça uma descrição..."}
              // numberOfLines={10}
              // multiline={true}
              // onChangeText={text => this.setState({ exercicioDesc: text })}
            >
              {this.state.exercicioDesc ? this.state.exercicioDesc : null}
            </Text>
          </View>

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

        {/* <View style={styles.btnContainer}> */}
          {/* <TouchableOpacity
            style={styles.btnActions}
            onPress={() => this.props.navigation.goBack()}
          >
            <Text style={styles.btnTxtActions}> Ok </Text>
          </TouchableOpacity> */}

          <TouchableOpacity style={styles.buttonContato} onPress={ () => this.props.navigation.goBack() }>
            <Text style={styles.buttonTextContato}>
              Voltar
                </Text>
          </TouchableOpacity>

        {/* </View> */}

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
    backgroundColor: Colors.cinzaMalveira,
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
    // backgroundColor: Colors.verdeEscuro
  },

  headerText: {
    color: Colors.preto,
    fontWeight: "bold",
    fontSize: 16,
    fontFamily: "maven-pro",
    marginTop: 25,
    marginBottom: 5,
    marginLeft: -10,
    width: Dimensions.get("window").width / 1.3
  },

  btnActions: {
    // backgroundColor: Colors.verdeNeon,
    width: window.window.width * 0.85,
    height: 40,
    borderRadius: 10,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
   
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

  txtNome: {
    fontWeight: "bold",
    color: Colors.verdeNeon,
    // height: 50,
    width: "85%",
    fontSize: 30,
    borderRadius: 5,
    // backgroundColor: Colors.branco,
    paddingLeft: 15,
    fontFamily: "open-sans",
    // elevation: 10,
    // shadowOffset: { width: 0, height: 10 },
    // shadowColor: "rgba(0, 0, 0, 0.25)",
    // shadowOpacity: 1.0,
    justifyContent: "center",
    alignItems: "center"
  },

  txtDesc: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.cinzaEscuro,
    // height: 150,
    width: "85%",
    fontSize: 14,
    borderRadius: 5,
    backgroundColor: Colors.branco,
    padding: 15,
    fontFamily: "open-sans",
    // paddingBottom: 100,
    elevation: 10,
    shadowOffset: { width: 0, height: 10 },
    shadowColor: "rgba(0, 0, 0, 0.25)",
    shadowOpacity: 1.0,
    marginTop: 15
  },

  buttonContato: {
    backgroundColor: Colors.verdeNeon,
    borderRadius: 10,
    borderColor: Colors.branco,
    borderWidth: 1,
    marginTop:10,
    marginBottom:10,
    height: 54,  
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    marginLeft: 10,
  },

  buttonTextContato: {
    color: Colors.branco,
    fontWeight: 'bold',
    fontSize: 16,
  },

  gif: {
    height: window.window.height * 0.4,
    width: window.window.width * 0.85,
    borderRadius: 10,
    margin: 15,
    padding: 2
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
