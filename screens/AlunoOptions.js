import React, { Component } from "react";
import { Image, View, Text, StyleSheet, TouchableOpacity } from "react-native";
import window from "../constants/Layout";
import { Ionicons } from "@expo/vector-icons";

export default class AlunoOptions extends Component {
 
  static navigationOptions = ({ navigation }) => {
    return {
      title: "Aluno Maromba",
      headerStyle: {
        backgroundColor: '#86C232',
      },
      headerTintColor: '#fff',
      headerTitleStyle: {
        fontWeight: "200",
        fontFamily: 'noto-sans',
        color: 'black',
        fontSize: 18,
      },
      headerLeft: (
        <TouchableOpacity style={{ marginLeft: 20}}>
          <Ionicons name="md-person" size={24} />
        </TouchableOpacity>
      ),
      headerRight: (
        <TouchableOpacity style={{ marginRight: 25}} onPress={() => this.props.navigation.navigate("BoasVindas")}>
          <Ionicons name="md-close" size={24} />
        </TouchableOpacity>
      ),
    }
  };

  render() {
    return (
      <View style={styles.container}>
        <Image source={require('../assets/images/bgFit.png')} style={styles.backgroundImage} />
        <View style={styles.botaoRow}>
          <TouchableOpacity style={styles.Botao}>
            <Ionicons style={styles.icon} name="md-analytics" size={56} />
            <View style={styles.botaoBottom}>
              <Text style={styles.textoBotao}>Avaliação Física</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.Botao} onPress={() => this.props.navigation.navigate("AlunoExercicios")}>
            <Ionicons style={styles.icon} name="md-bicycle" size={56} />
            <View style={styles.botaoBottom}>
              <Text style={styles.textoBotao}>Exercícios</Text>
            </View>
          </TouchableOpacity>
        </View>
        <View style={styles.botaoRow}>
          <TouchableOpacity style={styles.Botao}>
            <Ionicons style={styles.icon} name="md-chatbubbles" size={56} />
            <View style={styles.botaoBottom}>
              <Text style={styles.textoBotao}>Chat</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.BotaoInvisible}/>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#86C232",
  },

  backgroundImage: {
    flex: 1,
    resizeMode: 'contain',
    position: 'absolute',
  },

  botaoRow: {
    flexDirection: "row",
    width: window.window.width,
    height: window.window.height / 3,
    justifyContent: "space-around",
  },

  Botao: {
    width: 140,
    height: 140,
    backgroundColor: '#86C232',
    borderRadius: 10,
    justifyContent: "flex-end",
    alignItems: "center",
  },

  BotaoInvisible: {
    width: 140,
    height: 140,
    //backgroundColor: '#86C232',
    borderRadius: 10,
    justifyContent: "flex-end",
    alignItems: "center",
  },

  icon: {
    marginBottom: 25,
    color: 'black',
  },

  botaoBottom: {
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: "center",
    backgroundColor: 'black',
    width: 140,
    height: 30,
    paddingBottom: 5,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10
  },

  textoBotao: {
    fontFamily: 'noto-sans',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    color: 'white'
  },

});
