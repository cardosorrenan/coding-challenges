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
import { withNavigation } from 'react-navigation';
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
  },
  {
    nome: "Italo Alves",
    key: "f",
    plano: "semestral",
    avatar_url:
      "https://s3.amazonaws.com/uifaces/faces/twitter/adhamdannaway/128.jpg"
  },
  {
    nome: "Roney Sousa",
    key: "g",
    plano: "trimestral",
    avatar_url:
      "https://s3.amazonaws.com/uifaces/faces/twitter/adhamdannaway/128.jpg"
  },
  {
    nome: "Chico Deca",
    key: "h",
    plano: "anual",
    avatar_url:
      "https://s3.amazonaws.com/uifaces/faces/twitter/adhamdannaway/128.jpg"
  },
  {
    nome: "Zé Padeiro",
    key: "i",
    plano: "mensal",
    avatar_url:
      "https://s3.amazonaws.com/uifaces/faces/twitter/adhamdannaway/128.jpg"
  },
  {
    nome: "Zé Neguin",
    key: "j",
    plano: "semestral",
    avatar_url:
      "https://s3.amazonaws.com/uifaces/faces/twitter/adhamdannaway/128.jpg"
  }
];

const avatar_url =
  "https://s3.amazonaws.com/uifaces/faces/twitter/adhamdannaway/128.jpg";

/*
class ModalContent extends Component {

  state={
    isVisible: false
  }

  render() {
    let isVisible,
      userNome,
      userAvatar,
      userPlano = this.props;
    return (

    );
  }
}
*/

class CustomFlatListAlunos extends Component {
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

  exibeTreinos=()=>{
    this.setState({ modalVisible: false })
    this.props.navigation.navigate('CrudTreino',{ alunoKey: this.state.aluno.key, alunoNome: this.state.aluno.nome })
  }

  render() {
    const items = this.state.data.map(item => {
      return (
      <View style = {{marginTop: 0, paddingTop: 0, alignItems: 'center'}}>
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
      </View>
      );
    });

    return (
      <SafeAreaView>
        <View >
          
          <ScrollView>
            <TouchableOpacity style={styles.addAlunoButton}>
              <Ionicons name="md-add-circle-outline" size={45} color='#61892F' />
            </TouchableOpacity>
            {items}
          </ScrollView>
          
          <Modal
            // animationType="slide"
            // transparent={false}
            // userNome={this.state.aluno.nome}
            visible={this.state.modalVisible}
            children={
              <View>
                <View style={styles.modal}>
                  <View style={{ width: "100%", flexDirection: "row", alignItems: "center"}}>
                    <Image
                      style={styles.userAvatarModal}
                      source={{ uri: this.state.aluno.avatar_url }}
                    />
                    <View style={styles.dadosContainer}>
                      <Text style={styles.userNomeModal}>{this.state.aluno.nome}</Text>
                      <Text style={styles.userPlanoModal}>{this.state.aluno.plano}</Text>
                    </View>
                  </View>

                  <View style={styles.botoesModalContainer}>
                    
                    <View style={{flexDirection: 'row'}} >
                      <TouchableOpacity style={styles.botaoModal}>
                        <Ionicons name="md-lock" size={24} color="white" />
                        <Text style={styles.textoBotaoModal}>Alterar Dados</Text>
                      </TouchableOpacity>

                      <View style={styles.separator}/>

                      <TouchableOpacity style={styles.botaoModal} onPress={this.exibeTreinos}>
                        <Ionicons name="md-lock" size={24} color="white" />
                        <Text style={styles.textoBotaoModal}>Alterar Treino</Text>
                      </TouchableOpacity>

                      <View style={styles.separator}/>

                      <TouchableOpacity style={styles.botaoModal}>
                        <Ionicons name="md-trash" size={24} color="red" />
                        <Text style={styles.textoBotaoModal}>Excluir</Text>
                      </TouchableOpacity>

                      <View style={styles.separator}>
                      </View>
                      
                      <TouchableOpacity style={styles.botaoModal} onPress={() => { this.setState({ modalVisible: false }); }}>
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
    width: "90%",
    height: 100,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 0.2,
    borderBottomColor: '#99B378',
  },

  userAvatar: {
    borderWidth: 2,
    borderColor: '#61892F',
    height: window.window.height / 10 - 5,
    width: window.window.height / 10 - 5,
    borderRadius: (window.window.height / 10 - 5) / 2,
    marginHorizontal: 25
  },

  dadosContainer: {
    flexDirection: "column",
  },

  userNome: {
    color: "#61892F",
    fontWeight: "bold",
    fontSize: 16,
    fontFamily: 'maven-pro',
    marginBottom: 5
  },

  userPlano: {
    fontFamily: 'maven-pro',
    color: "#61892F",
    fontSize: 13
  },

  addAlunoButton: {
    justifyContent: "space-around",
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    height: 60,
    position: 'relative',
    top: 10,
  },

  addAlunoButtonText: {
    color: branco,
    fontWeight: "bold",
    fontSize: 25
  },

  modal: {
    backgroundColor: "#86C232",
    alignSelf: "center",
    width: window.window.width - 20,
    height: 280,
    padding: 22,
    alignItems: "center",
    borderRadius: 4,
    borderColor: "rgba(0, 0, 0, 0.1)",
  },

  userAvatarModal: {
    borderWidth: 3,
    borderColor: '#FFF',
    height: window.window.height / 5.5 - 5,
    width: window.window.height / 5.5 - 5,
    borderRadius: 100,
    marginHorizontal: 25
  },

  userNomeModal: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 21,
    fontFamily: 'maven-pro',
    marginBottom: 5
  },

  userPlanoModal: {
    fontFamily: 'maven-pro',
    color: "#FFF",
    fontSize: 16
  },

  botaoModal: {
    width: 70,
    height: 100,
    marginLeft: 2,
    marginRight: 2,
    paddingTop: 20,
    marginBottom: 5,
    alignItems: "center",
    justifyContent: "flex-start",
  },

  separator: {
    height: 100,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },

  textoBotaoModal: {
    marginTop: 10,
    fontFamily: 'maven-pro',
    color: "#FFF",
    textAlign: "center",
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

export default withNavigation(CustomFlatListAlunos);