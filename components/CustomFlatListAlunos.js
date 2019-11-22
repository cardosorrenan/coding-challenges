import React, { Component } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  SafeAreaView,
  ScrollView
} from "react-native";
import Modal from "react-native-modal";
import * as Colors from "../assets/colors/colors";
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


class CustomFlatListAlunos extends Component {
  constructor(props) {
    super(props);
    this.state = {
      data: mockAlunos,
      modalVisible: false,
      aluno: "",
    };
  }

  exibeTreinos=()=>{
    this.setState({ modalVisible: false })
    this.props.navigation.navigate('CrudTreino', { alunoKey: this.state.aluno.key, alunoNome: this.state.aluno.nome } )
  }

  exibeAvaliacao=()=>{
    this.setState({ modalVisible: false })
    this.props.navigation.navigate('ViewAvaliacao', { 
      aluno: this.state.aluno,
      ehPersonal: true,
    })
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
              <Ionicons name="md-add-circle-outline" size={45} color={Colors.verdeEscuro} />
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
                  <TouchableOpacity style={styles.botaoSup} onPress={() => { this.setState({ modalVisible: false }); }}>
                    <Ionicons name="md-log-out" size={24} color={Colors.branco} />
                    <Text style={styles.textoBotaoSup}>Voltar</Text>
                  </TouchableOpacity>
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
                      <TouchableOpacity style={styles.botaoModal} onPress={this.exibeAvaliacao}>
                        <Ionicons name="md-analytics" size={24} color={Colors.branco} />
                        <Text style={styles.textoBotaoModal}>Avaliação</Text>
                      </TouchableOpacity>
                      <View style={styles.separator}/>
                      <TouchableOpacity style={styles.botaoModal} onPress={this.exibeTreinos}>
                        <Ionicons name="md-fitness" size={24} color={Colors.branco} />
                        <Text style={styles.textoBotaoModal}>Treinos</Text>
                      </TouchableOpacity>
                      <View style={styles.separator}/>
                      <TouchableOpacity style={styles.botaoModal}>
                        <Ionicons name="md-information-circle-outline" size={24} color={Colors.branco} />
                        <Text style={styles.textoBotaoModal}>Dados</Text>
                      </TouchableOpacity>
                      <View style={styles.separator}>
                      </View>            
                      <TouchableOpacity style={styles.botaoModal}>
                        <Ionicons name="md-trash" size={24} color={Colors.vermelhoVivo} />
                        <Text style={styles.textoBotaoModal}>Excluir</Text>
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
    borderColor: Colors.verdeEscuro,
    height: window.window.height / 10 - 5,
    width: window.window.height / 10 - 5,
    borderRadius: (window.window.height / 10 - 5) / 2,
    marginHorizontal: 25
  },

  dadosContainer: {
    flexDirection: "column",
  },

  userNome: {
    color: Colors.verdeEscuro,
    fontWeight: "bold",
    fontSize: 16,
    fontFamily: 'maven-pro',
    marginBottom: 5
  },

  userPlano: {
    fontFamily: 'maven-pro',
    color: Colors.verdeEscuro,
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
    color: Colors.branco,
    fontWeight: "bold",
    fontSize: 25
  },

  modal: {
    backgroundColor: Colors.verdeEscuro,
    alignSelf: "center",
    width: window.window.width - 20,
    height: 340,
    padding: 22,
    alignItems: "center",
    borderRadius: 10,
    borderColor: "rgba(0, 0, 0, 0.1)",
  },

  userAvatarModal: {
    borderWidth: 3,
    borderColor: Colors.branco,
    height: window.window.height / 5.5 - 5,
    width: window.window.height / 5.5 - 5,
    borderRadius: 100,
    marginHorizontal: 25
  },

  userNomeModal: {
    color: Colors.branco,
    fontWeight: "bold",
    fontSize: 21,
    fontFamily: 'maven-pro',
    marginBottom: 5
  },

  userPlanoModal: {
    fontFamily: 'maven-pro',
    color: Colors.branco,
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
    marginTop: 20,
    fontSize: 14,
    fontWeight: "300",
    fontFamily: 'maven-pro',
    color: Colors.branco,
    textAlign: "center",
  },
  
  botoesModalContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    position: 'absolute',
    bottom:5,
    width: "100%"
  },

  botaoSup: {
    marginLeft: 2,
    marginRight: 2,
    padding: 5,
    marginLeft: "75%",
    marginBottom: 20,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",

  },

  textoBotaoSup: {
    marginLeft: 10,
    fontSize: 14,
    fontWeight: "300",
    fontFamily: 'maven-pro',
    color: Colors.branco,
    textAlign: "center",
  },

});

export default withNavigation(CustomFlatListAlunos);