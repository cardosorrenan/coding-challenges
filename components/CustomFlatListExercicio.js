import React, { Component } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView
} from "react-native";
import window from "../constants/Layout";
import { Ionicons } from "@expo/vector-icons";
import { withNavigation, ScrollView } from "react-navigation";
import { Dimensions } from "react-native";
import Modal from "react-native-modal";

import * as Colors from "../assets/colors/colors";

import firebase from "../database/FireApiKeys";

const database = firebase.database();

var lista = [];

class CustomFlatListExercicios extends Component {
  constructor(props) {
    super(props);
    this.state = {
      data: [],
      modalVisibility: false,
      exNome: "",
      exKey: "",
      //estado que recebe a prop dizendo se quem ta vendo essa tela é u
      aluno: false
    };
  }

  addExercicio = () => {
    this.props.navigation.navigate("CadastrarExercicios", {
      exercicioKey: null,
      exercicioNome: null,
      exercicioDesc: null,
      isAddNew: true
    });
  };

  alteraExercicio = item => {
    this.props.navigation.navigate("CadastrarExercicios", {
      exercicioKey: item.key,
      exercicioNome: item.name,
      exercicioDesc: item.desc,
      exercicioGif: item.gif,
      isAddNew: false
    });
  };

  detalhesExercicio = item => {
    this.props.navigation.navigate("DetalhesExercicio", {
      exercicioNome: item.name,
      exercicioDesc: item.desc,
      exercicioGif: item.gif
    });
  };

  // parseExercicios = item => {
  //   const { key: _id } = item;
  //   return _id;
  // };

  componentDidMount() {
    database.ref("exercicios").on("value", snapshot => {
      this.state.data = [];

      lista = [];

      snapshot.forEach(child => {
        lista.push({
          name: child.val().nome,
          key: child.key,
          desc: child.val().desc,
          gif: child.val().gif
        });
      });

      console.log("lista: " + lista);

      this.setState({
        data: lista
      });
    });
    console.log("state" + this.state.data);

  }

  render() {
    const items = this.state.data.map(item => {
      console.log(item);
      console.log("key: " + item.key);
      return (
        <View style={styles.flatList} key={item.key}>
          {/* se for um personal, carrega a tela de editar exercicio
          se for um aluno, carrega a tela de detalhes de exercicio */}
          {this.props.addIcon ? (
            <TouchableOpacity
              style={styles.itemList}
              onPress={() => this.alteraExercicio(item)}
            >
              <Text style={styles.tipoTreino}>{item.name}</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.itemListAluno}
              onPress={() => this.detalhesExercicio(item)}
            >
              <Text style={styles.tipoTreino}>{item.name}</Text>
            </TouchableOpacity>
          )}

          {this.props.addIcon ? (
            <TouchableOpacity
              style={styles.iconTrash}
              onPress={() => {
                this.setState({
                  exKey: item.key,
                  exNome: item.name,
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

    if (this.props.addIcon) {
      return (
        <SafeAreaView style={styles.container}>
          <ScrollView>
            <TouchableOpacity
              style={styles.addTreinoButton}
              onPress={this.addExercicio}
            >
              <Ionicons
                name="md-add-circle-outline"
                size={45}
                color="#61892F"
              />
            </TouchableOpacity>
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
                  Tem certeza que deseja excluir o exercício:{" "}
                  {this.state.exNome}
                </Text>
                <View style={styles.modalBtns}>
                  
                  <TouchableOpacity
                    style={styles.iconTrash}
                    onPress={() => {
                      database.ref("exercicios/" + this.state.exKey).remove();
                      console.log("removido: " + this.state.exNome);
                      this.setState({
                        modalVisibility: false
                      });
                      // this.setState({
                      //   exKey: item.key,
                      //   exNome: item.name,
                      //   modalVisibility: true
                      // });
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
      );
    } else {
      // Aqui é o caso quando o aluno for consumir esse componente, não terá o botão de adicionar
      return (
        <SafeAreaView style={styles.containerAluno}>
          <View>{items}</View>
        </SafeAreaView>
      );
    }
  }
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    width: Dimensions.get("window").width,
    alignItems: "center"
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

  iconExit:{
    marginLeft: window.window.width * 0.7,
    width: 50,
    height: 50,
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
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10
  },
  iconModal: {
    height: 70,
    marginBottom: 25,
    width: 70,
    // backgroundColor: "#61892F",
    elevation: 10,
    shadowOffset: { width: 0, height: 10 },
    shadowColor: "rgba(0, 0, 0, 0.25)",
    shadowOpacity: 1.0,
    // borderBottomRightRadius: 10,
    // borderTopRightRadius: 10,
    // borderBottomWidth: 0.2,
    // borderBottomColor: "#99B378",
    justifyContent: "center",
    alignItems: "center"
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

export default withNavigation(CustomFlatListExercicios);
