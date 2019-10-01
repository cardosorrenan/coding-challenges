import React, { Component } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  SafeAreaView,
  ScrollView
} from "react-native";

import Modal from "react-native-modal";

import {
  cinzaEscuro,
  verdeEscuro,
  branco,
  verdeNeon,
  verdeNormal
} from "../assets/colors/colors";
import window from "../constants/Layout";
import { Ionicons } from "@expo/vector-icons";

const mockAlunos = [
  {
    nome: "Italo Alves",
    key: "a",
    plano: "semestral",
    avatar_url:
      "https://s3.amazonaws.com/uifaces/faces/twitter/adhamdannaway/128.jpg"
  },
  {
    nome: "Roney Sousa",
    key: "b",
    plano: "trimestral",
    avatar_url:
      "https://s3.amazonaws.com/uifaces/faces/twitter/adhamdannaway/128.jpg"
  },
  {
    nome: "Chico Deca",
    key: "c",
    plano: "anual",
    avatar_url:
      "https://s3.amazonaws.com/uifaces/faces/twitter/adhamdannaway/128.jpg"
  },
  {
    nome: "Zé Padeiro",
    key: "d",
    plano: "mensal",
    avatar_url:
      "https://s3.amazonaws.com/uifaces/faces/twitter/adhamdannaway/128.jpg"
  },
  {
    nome: "Zé Neguin",
    key: "e",
    plano: "semestral",
    avatar_url:
      "https://s3.amazonaws.com/uifaces/faces/twitter/adhamdannaway/128.jpg"
  }
  // {
  //   nome: "Italo Alves",
  //   key: "a",
  //   plano: "semestral",
  //   avatar_url:
  //     "https://s3.amazonaws.com/uifaces/faces/twitter/adhamdannaway/128.jpg"
  // },
  // {
  //   nome: "Roney Sousa",
  //   key: "b",
  //   plano: "trimestral",
  //   avatar_url:
  //     "https://s3.amazonaws.com/uifaces/faces/twitter/adhamdannaway/128.jpg"
  // },
  // {
  //   nome: "Chico Deca",
  //   key: "c",
  //   plano: "anual",
  //   avatar_url:
  //     "https://s3.amazonaws.com/uifaces/faces/twitter/adhamdannaway/128.jpg"
  // },
  // {
  //   nome: "Zé Padeiro",
  //   key: "d",
  //   plano: "mensal",
  //   avatar_url:
  //     "https://s3.amazonaws.com/uifaces/faces/twitter/adhamdannaway/128.jpg"
  // },
  // {
  //   nome: "Zé Neguin",
  //   key: "e",
  //   plano: "semestral",
  //   avatar_url:
  //     "https://s3.amazonaws.com/uifaces/faces/twitter/adhamdannaway/128.jpg"
  // }
];

const avatar_url =
  "https://s3.amazonaws.com/uifaces/faces/twitter/adhamdannaway/128.jpg";

// class ModalContent extends Component {

//   state={
//     isVisible: false
//   }

//   render() {
//     let isVisible,
//         userNome,
//         userAvatar,
//         userPlano = this.props;
//     return (

//     );
//   }
// }
export default class CustomFlatListAlunos extends Component {
  constructor(props) {
    super(props);
    this.state = {
      data: mockAlunos,
      modalVisible: false,
      aluno: {
        nome: "Zé Neguin",
        key: "e",
        plano: "semestral",
        avatar_url:
          "https://s3.amazonaws.com/uifaces/faces/twitter/adhamdannaway/128.jpg"
      }
    };
  }

  render() {
    const items = this.state.data.map(item => {
      return (
        <TouchableOpacity
          key={item.key}
          style={styles.itemList}
          onPress={() => {
            this.setState({
              modalVisible: !this.state.modalVisible,
              aluno: item
            });
          }}
        >
          <Image style={styles.userAvatar} source={{ uri: item.avatar_url }} />
          <View style={styles.dadosContainer}>
            <Text style={styles.userNome}>{item.nome}</Text>
            <Text style={styles.userPlano}>{item.plano}</Text>
          </View>
        </TouchableOpacity>
      );
    });

    return (
      <SafeAreaView>
        <View>
          <ScrollView style={{ width: window.window.width, height: "80%" }}>
            {items}
          </ScrollView>
          <TouchableOpacity style={styles.addAlunoButton}>
            {/* <Ionicons name="md-add-circle" size={42} color="white" /> */}
            <Text style={styles.addAlunoButtonText}>Adicionar Aluno</Text>
          </TouchableOpacity>
          <Modal
            // animationType="slide"
            // transparent={false}
            // userNome={this.state.aluno.nome}
            visible={this.state.modalVisible}
            children={
              <View>
                <View style={styles.modal}>
                  <View style={{ width: "100%", flexDirection: "row" }}>
                    <Image
                      style={styles.userAvatar}
                      source={{ uri: this.state.aluno.avatar_url }}
                    />
                    <View style={styles.dadosContainer}>
                      <Text style={styles.userNome}>{this.state.aluno.nome}</Text>
                      <Text style={styles.userPlano}>{this.state.aluno.plano}</Text>
                    </View>
                  </View>

                  <View style={styles.botoesModalContainer}>
                    
                    <View style={{flexDirection: 'row'}} >
                      <TouchableOpacity style={styles.botaoModal}>
                        <Ionicons name="md-lock" size={24} color="white" />
                        <Text style={styles.textoBotaoModal}>Alterar Dados</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={styles.botaoModal}>
                        <Ionicons name="md-lock" size={24} color="white" />
                        <Text style={styles.textoBotaoModal}>Alterar Treinos</Text>
                      </TouchableOpacity>
                    </View>

                    <View style={{flexDirection: 'row'}} >
                      <TouchableOpacity style={styles.botaoModal}>
                        <Ionicons name="md-trash" size={24} color="red" />
                        <Text style={styles.textoBotaoModal}>Excluir</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.botaoModal}
                        onPress={() => {
                          this.setState({
                            modalVisible: false
                          });
                        }}
                      >
                        <Ionicons name="md-close" size={24} color="red" />
                        <Text style={styles.textoBotaoModal}>Cancelar</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
            }
          />
        </View>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  itemList: {
    backgroundColor: verdeEscuro,
    width: window.window.width,
    borderRadius: 5,
    height: window.window.height / 10,
    flexDirection: "row",
    // justifyContent: 'center',
    alignItems: "center",
    marginTop: 2,
    marginBottom: 2
  },
  userAvatar: {
    height: window.window.height / 10 - 5,
    width: window.window.height / 10 - 5,
    borderRadius: (window.window.height / 10 - 5) / 2,
    marginLeft: 5
  },
  dadosContainer: {
    flexDirection: "column",
    marginLeft: 15
  },
  userNome: {
    color: branco,
    fontWeight: "bold",
    fontSize: 25
  },
  userPlano: {
    color: branco
  },
  addAlunoButton: {
    backgroundColor: verdeNormal,
    justifyContent: "space-around",
    flexDirection: "row",
    alignItems: "center"
  },
  addAlunoButtonText: {
    color: branco,
    fontWeight: "bold",
    fontSize: 25
  },
  modal: {
    // height: 150,
    backgroundColor: cinzaEscuro,
    alignSelf: "center",
    // margin: 5,

    // justifyContent: 'flex-end',
    // margin: 0,
    width: window.window.width - 20,
    height: window.window.width - 20,
    padding: 22,
    // justifyContent: "center",
    alignItems: "center",
    borderRadius: 4,
    borderColor: "rgba(0, 0, 0, 0.1)"
    // flexDirection: "row"
  },
  botaoModal: {
    backgroundColor: verdeNeon,
    width: 70,
    height: 70,
    marginLeft: 2,
    marginRight: 2,
    // alignSelf: "flex-end",
    marginBottom: 5,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 5
  },
  textoBotaoModal: {
    color: cinzaEscuro,
    textAlign: "center",
    // marginLeft: 5
  },
  botoesModalContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    // alignSelf: "center",
    position: 'absolute',
    bottom:5,
    width: "100%"
  }
});
