import React, { Component } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView
} from "react-native";
import window from "../constants/Layout";
import { Ionicons } from "@expo/vector-icons";
import { withNavigation } from 'react-navigation';
import { Dimensions } from "react-native";
import * as Colors from "../assets/colors/colors";
import Modal from "react-native-modal";


const Avaliacoes = [
  {
    keyAvaliacao: "a",
    keyAluno: "66",
    dataAvaliacao: "12-10-12",
    ombro: "121012",
    torax: "121012",
    cintura: "121012",
    abdômen: "121012",
    quadril: "121012", 
    bracoDir: "121012", 
    bracoEsq: "121012", 
    antebracoDir: "121012", 
    antebracoEsq: "121012", 
    coxaDireita: "121012", 
    coxaEsq: "121012", 
    pernaDir: "121012", 
    pernaEsq: "121012", 
    peso: "121012", 
    subescap: "121012", 
    abdominal: "121012", 
    tricipital: "121012", 
    coxa: "121012", 
    peitoral: "121012", 
    supraIlíaca: "121012", 
    axilarMedia: "121012", 
    percentGordura: "121012", 
    icq: "121012", 
    deadLift: "121012", 
    agachamentoLivre: "121012", 
    supinoReto: "121012", 
    puxador: "121012", 
    abdominal: "121012", 
    apoioFrente: "121012", 
    metros2400: "121012", 
  },
  {
    keyavaliacao: "b",
    keyAluno: "66",
    dataAvaliacao: "12-11-12",
    ombro: "121112",
    torax: "121112",
    cintura: "121112",
    abdômen: "121112",
    quadril: "121112", 
    bracoDir: "121112", 
    bracoEsq: "121112", 
    antebracoDir: "121112", 
    antebracoEsq: "121112", 
    coxaDireita: "121112", 
    coxaEsq: "121112", 
    pernaDir: "121112", 
    pernaEsq: "121112", 
    peso: "121112", 
    subescap: "121112", 
    abdominal: "121112", 
    tricipital: "121112", 
    coxa: "121112", 
    peitoral: "121112", 
    supraIlíaca: "121112", 
    axilarMedia: "121112", 
    percentGordura: "121112", 
    icq: "121112", 
    deadLift: "121112", 
    agachamentoLivre: "121112", 
    supinoReto: "121112", 
    puxador: "121112", 
    abdominal: "121112", 
    apoioFrente: "121112", 
    metros2400: "121112", 
  },
  {
    keyAvaliacao: "c",
    keyAluno: "66",
    dataAvaliacao: "12-12-12",
    ombro: "121212",
    torax: "121212",
    cintura: "121212",
    abdômen: "121212",
    quadril: "121212", 
    bracoDir: "121212", 
    bracoEsq: "121212", 
    antebracoDir: "121212", 
    antebracoEsq: "121212", 
    coxaDireita: "121212", 
    coxaEsq: "121212", 
    pernaDir: "121212", 
    pernaEsq: "121212", 
    peso: "121212", 
    subescap: "121212", 
    abdominal: "121212", 
    tricipital: "121212", 
    coxa: "121212", 
    peitoral: "121212", 
    supraIlíaca: "121212", 
    axilarMedia: "121212", 
    percentGordura: "121212", 
    icq: "121212", 
    deadLift: "121212", 
    agachamentoLivre: "121212", 
    supinoReto: "121212", 
    puxador: "121212", 
    abdominal: "121212", 
    apoioFrente: "121212", 
    metros2400: "121212", 
  },
];

class CustomFlatListTreinos extends Component {
  constructor(props) {
    super(props);
    this.state = {
      data: Avaliacoes,
      modalVisibility: false,
      aluno: this.props.navigation.state.params.aluno,
    };
  }

  addAvaliacao = () => {
    this.props.navigation.navigate('CadastroAvaliacao', { 
      aluno: this.state.aluno,
    })
  };


  alteraAvaliacaoEspecifico = item => {
    this.props.navigation.navigate('AlteraAvaliacaoEspecifico', { 
      aluno: this.state.aluno,
      avaliacao: item, 
    })
  };

  visualizaAvaliacaoEspecifico = item => {
    this.props.navigation.navigate('VisualizaAvaliacaoEspecifico', { 
      keyAvaliacao: item.keyAvaliacao, 
      dataAvaliacao: item.dataAvaliacao  
    })
  };

  render() {
    const items = this.state.data.map(item => {
      console.log(item);
      console.log("key: " + item.key);
      return (
        
        <View style={styles.flatList} key={item.key}>
          {/* se for um personal, carrega a tela de editar avaliacao
          se for um aluno, carrega a tela de detalhes de avaliacao */}
          {this.props.ehPersonal ? (
            <TouchableOpacity
              style={styles.itemList}
              onPress={() => this.alteraAvaliacaoEspecifico(item)}
            >
              <Text style={styles.tipoTreino}>{item.dataAvaliacao}</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.itemListAluno}
              onPress={() => this.visualizaAvaliacaoEspecifico(item)}
            >
              <Text style={styles.tipoTreino}>{item.dataAvaliacao}</Text>
            </TouchableOpacity>
          )}
          
          {this.props.ehPersonal ? (
            <TouchableOpacity
              style={styles.iconTrash}
              onPress={() => {
                this.setState({
                  keyAvaliacao: item.keyAvaliacao,
                  dataAvaliacao: item.dataAvaliacao,
                  modalVisibility: true
                });
              }}
            >
              <Ionicons
                name="md-trash"
                size={32}
                color={"#FFF"}
              />
            </TouchableOpacity>
          ) : null}
        </View>
      );
    });

 
      return (
        <SafeAreaView style={styles.container}>
          <ScrollView>
            {this.props.ehPersonal ? (
              <TouchableOpacity
                style={styles.addTreinoButton}
                onPress={this.addAvaliacao}
              >
                <Ionicons
                  name="md-add-circle-outline"
                  size={45}
                  color="#61892F"
                />
              </TouchableOpacity>
            ) : null}
            {items}
          </ScrollView>
          
          <Modal
         
            isVisible={this.state.modalVisibility}
            children={
              <View style={styles.modal}>

                <TouchableOpacity
                  style={styles.iconExit}
                  onPress={() => {
                    this.setState({
                      modalVisibility: false
                    });
                  }}
                >
                  <Ionicons
                    name="md-close-circle"
                    size={32}
                    color={Colors.branco}
                  />
                </TouchableOpacity>

                <Text style={styles.modalTxt}>
                  Tem certeza que deseja excluir a avaliação com data {this.state.dataAvaliacao}?
                </Text>

                <View style={styles.modalBtns}>
                  <TouchableOpacity
                    style={styles.iconTrash}
                    onPress={() => {
                      database.ref("avaliacao/" + this.state.keyAvaliacao).remove();
                      console.log("removido: " + this.state.exNome);
                      this.setState({
                        modalVisibility: false
                      });
                    }}
                  >
                    <Ionicons
                      name="md-trash"
                      size={32}
                      color={"#FFF"}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            }
          />
        </SafeAreaView>
      )
 
  }
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    width: Dimensions.get("window").width,
    alignItems: "center",
    marginTop: 25,
  },

  modalBtns: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%"
  },

  modal: {
    backgroundColor: Colors.verdeEscuro,
    alignSelf: "center",
    width: window.window.width - 20,
    height: 200,
    padding: 22,
    alignItems: "center",
    borderRadius: 10,
    borderColor: "rgba(0, 0, 0, 0.1)",
    justifyContent: "space-around"
  },

  modalTxt: {
    color: "#FFF",
    alignSelf: 'center',
    textAlign: 'center',
    fontSize: 18,
    fontFamily: "noto-sans",
    marginBottom: 25
  },

  containerAluno: {
    justifyContent: "center",
    width: Dimensions.get("window").width,
    alignItems: "center",
    marginTop: 50
  },

  flatList: {
    marginTop: 0,
    paddingTop: 0,
    alignItems: "center",
    width: Dimensions.get("window").width,
    flexDirection: "row",
    justifyContent: "center"
  },

  addTreinoButton: {
    marginTop: 10,
    marginBottom: 25,
    justifyContent: "center",
    alignItems: "center"
  },

  itemList: {
    width: "80%",
    height: 50,
    marginBottom: 25,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#61892F",
    borderBottomWidth: 0.2,
    borderBottomColor: "#99B378",
    borderRadius: 10,
    elevation: 10,
    shadowOffset: { width: 0, height: 10 },
    shadowColor: "rgba(0, 0, 0, 0.25)",
    shadowOpacity: 1.0
    // borderBottomLeftRadius: 10,
    // borderTopLeftRadius: 10,
  },

  itemListAluno: {
    width: "90%",
    height: 50,
    marginBottom: 25,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#61892F",
    borderBottomWidth: 0.2,
    borderBottomColor: "#99B378",
    borderRadius: 10,
    elevation: 10,
    shadowOffset: { width: 0, height: 10 },
    shadowColor: "rgba(0, 0, 0, 0.25)",
    shadowOpacity: 1.0
    // borderBottomLeftRadius: 10,
    // borderTopLeftRadius: 10,
  },

  iconTrash: {
    height: 50,
    marginBottom: 25,
    marginLeft: 5,
    width: 40,
    alignSelf: "center",
    backgroundColor: Colors.vermelhoPanoDePrato,
    elevation: 10,
    shadowOffset: { width: 0, height: 10 },
    shadowColor: "rgba(0, 0, 0, 0.25)",
    shadowOpacity: 1.0,
    // borderBottomRightRadius: 10,
    // borderTopRightRadius: 10,
    color: "white",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10
  },

  iconExit:{
    marginLeft: window.window.width * 0.7,
    width: 50,
    height: 50,
  },

  userAvatar: {
    borderWidth: 2,
    borderColor: "#61892F",
    height: window.window.height / 10 - 5,
    width: window.window.height / 10 - 5,
    borderRadius: (window.window.height / 10 - 5) / 2,
    marginHorizontal: 25
  },

  dadosContainer: {
    flexDirection: "column"
  },

  tipoTreino: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
    fontFamily: "maven-pro",
    marginBottom: 5
  }
});

export default withNavigation(CustomFlatListTreinos);