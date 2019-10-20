import React, { Component } from "react";
import {
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView
} from "react-native";

import * as ImagePicker from "expo-image-picker";

import * as Colors from "../assets/colors/colors";
import window from "../constants/Layout";

export default class CadastrarExercicios extends Component {
  render() {
    return (
      <KeyboardAvoidingView style={styles.container} behavior="padding" enabled>
        <TouchableOpacity
          style={styles.btnGif}
          onPress={() => {
            ImagePicker.launchImageLibraryAsync(ImagePicker.MediaTypeOptions.Images);
          }}
        >
          <Text style={styles.btnTxt}> Insira aqui o GIF </Text>
        </TouchableOpacity>
        <TextInput style={styles.txtInput} placeholder={"Nome do exercício"} />

        <View style={styles.textAreaContainer}>
          <Text>Descrição do Exercício</Text>
          <TextInput
            style={styles.textArea}
            underlineColorAndroid="transparent"
            numberOfLines={10}
            multiline={true}
          />
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            width: window.window.width
          }}
        >
          <TouchableOpacity style={styles.btnActions}>
            <Text style={styles.btnTxtActions}> Cancelar </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnActions}>
            <Text style={styles.btnTxtActions}> Salvar </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.branco,
    justifyContent: "space-around",
    alignItems: "center"
  },
  btnGif: {
    // backgroundColor: Colors.verdeEscuro,
    borderStyle: "dotted",
    borderWidth: 2,
    width: window.window.width - 50,
    height: 50,
    borderRadius: 10,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderColor: Colors.verdeEscuro
  },
  btnActions: {
    backgroundColor: Colors.verdeEscuro,
    width: window.window.width / 3,
    height: 50,
    borderRadius: 10,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center"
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
    borderColor: Colors.verdeEscuro
  },
  txtDesc: {
    borderWidth: 2,
    width: window.window.width - 50,
    height: 250,
    borderRadius: 10,
    borderColor: Colors.verdeEscuro
  },
  textAreaContainer: {
    width: window.window.width - 50
  },
  textArea: {
    borderColor: Colors.verdeEscuro,
    borderWidth: 2,
    borderRadius: 10,
    padding: 5,
    height: 150,
    justifyContent: "flex-start",
    marginTop: 5
  }
});
