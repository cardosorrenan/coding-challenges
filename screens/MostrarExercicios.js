import React, { Component } from "react";
import { View, Image, StyleSheet, Text, ScrollView } from "react-native";
import * as Colors from "../assets/colors/colors";
import window from "../constants/Layout";

export default class MostrarExercicios extends Component {
  state = {
    descricao:
      "1. Em pé, mantenha os pés afastados na largura do quadril e os joelhos levemente flexionados, criando uma base que proporcione bastante estabilidade e equilíbrio. 2. Segure os halteres (ou a barra) com os braços estendidos ao lado do tronco. 3. Deixe a palma das mãos voltadas para a frente. 4. Flexione os braços e leve os pesos até aproximadamente a altura dos ombros, fazendo um movimento concentrado e mantendo os cotovelos próximos ao tronco. 5. Desça devagar até quase estender os braços."
  };

  render() {
    return (
      <ScrollView style={styles.container}>
        <Image
          style={styles.imagem}
          source={{
            uri:
              "https://thumbs.gfycat.com/FluidRectangularBonobo-size_restricted.gif"
          }}
        />
        <Text style={styles.nome}>Rosca Direta</Text>
        <Text style={styles.descricaoTitle}>Descrição do Exercício:</Text>
        <Text style={styles.descricaoTxt}>{this.state.descricao}</Text>
      </ScrollView>
    );
  }

  static navigationOptions = {
    title: "Detalhes do Exercício",
    headerStyle: {
      backgroundColor: Colors.cinzaEscuro
    },
    headerTintColor: Colors.branco
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: 'center',
    backgroundColor: Colors.cinzaEscuro
  },
  imagem: {
    width: window.window.width - 30,
    height: 200,
    marginTop: 30,
    alignSelf: "center",
    borderRadius: 10
  },
  nome: {
    color: Colors.branco,
    fontSize: 40,
    textAlign: "left",
    fontWeight: "bold",
    marginTop: 30,
    marginLeft: 5
  },
  descricaoTitle: {
    color: Colors.branco,
    marginTop: 10,
    marginLeft: 5,
    fontSize: 20
  },
  descricaoTxt: {
    color: Colors.branco,
    marginLeft: 5,
    textAlign: "justify",
    marginTop: 5,
    marginRight: 5,
    marginBottom: 10,
  }
});
