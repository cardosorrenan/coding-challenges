import React, { Component } from "react";
import { Image, View, Text, StyleSheet, TouchableOpacity } from "react-native";
import window from "../constants/Layout";
import { Ionicons } from "@expo/vector-icons";

export default class AlunoExercicios extends Component {
 
  static navigationOptions = ({ navigation }) => {
    return {
      title: "Exercicios",
      headerStyle: {
        backgroundColor: '#86C232',
      },
      headerTintColor: '#000',
      headerTitleStyle: {
        fontWeight: "200",
        fontFamily: 'noto-sans',
        color: 'black',
        fontSize: 18,
  
      },
      
    }
  };

  render() {
    return (
      <View style={styles.container}>
        <View style={styles.botaoRow}>
          <TouchableOpacity style={styles.Botao}>
            <Text style={styles.textoBotao}>Exercício 1</Text>
          </TouchableOpacity>
         </View>

         <View style={styles.botaoRow}>
          <TouchableOpacity style={styles.Botao}>
            <Text style={styles.textoBotao}>Exercício 2</Text>
          </TouchableOpacity>
         </View>       

        <View style={styles.botaoRow}>
          <TouchableOpacity style={styles.Botao}>
            <Text style={styles.textoBotao}>Exercício 3</Text>
          </TouchableOpacity>          
        </View>

      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    backgroundColor: "#FFF",
    marginTop: 30
  },

  botaoRow: {
    flexDirection: "row",
    width: window.window.width,
    height: window.window.height / 7,
    justifyContent: "space-around",
    
  },

  Botao: {
    width: 300,
    height: 60,
    backgroundColor: '#61892F',
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",    
  },

  textoBotao: {
    color: "#FFF",  
    fontWeight: "bold",
  },


});
