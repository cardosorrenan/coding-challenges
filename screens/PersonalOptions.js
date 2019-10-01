//import liraries
import React, { Component } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

import window from "../constants/Layout";
import {
  branco,
  verdeNeon,
  cinzaEscuro,
  verdeEscuro,
  verdeNormal
} from "../assets/colors/colors";

import { Ionicons } from "@expo/vector-icons";

// create a component
class PersonalOptions extends Component {
  static navigationOptions = {
    title: "Menu Principal",
    headerStyle: {
      backgroundColor: cinzaEscuro
    },
    headerTintColor: branco
  };

  render() {
    return (
      <View style={styles.container}>
        <View style={styles.botaoContainer}>
          <TouchableOpacity style={styles.Botao}>
            <Ionicons name="ios-body" size={42} color="white" />
            <Text style={styles.textoBotao}>Alunos</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.Botao}>
            <Ionicons name="md-bicycle" size={42} color="white" />
            <Text style={styles.textoBotao}>Exercicios</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.botaoContainer}>
          <TouchableOpacity style={styles.Botao}>
            <Ionicons name="md-chatbubbles" size={42} color="white" />
            <Text style={styles.textoBotao}>Chat</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.Botao}>
            <Ionicons name="md-analytics" size={42} color="white" />
            <Text style={styles.textoBotao}>Avaliações Físicas</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.textoBit}>BIT TREINOS</Text>
      </View>
    );
  }
}

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: cinzaEscuro
  },
  Botao: {
    // flex: 2,
    width: 150,
    height: 150,
    backgroundColor: verdeNormal,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center"
  },
  botaoContainer: {
    flexDirection: "row",
    width: window.window.width,
    height: window.window.height / 3,
    justifyContent: "space-around"
    // backgroundColor: branco
  },
  textoBotao: {
    color: branco,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 10
    // fontSize: 25
  },
  textoBit: {
    color: verdeNeon,
    fontWeight: "bold",
    fontSize: 20
  },
  sobre: {
    backgroundColor: verdeNormal,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center"
  }
});

//make this component available to the app
export default PersonalOptions;
