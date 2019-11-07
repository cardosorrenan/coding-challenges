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

const mockTreinos = [
  {
    nomeTreino: "A",
    key: "a",
  },
  {
    nomeTreino: "B",
    key: "b",
  },
  {
    nomeTreino: "C",
    key: "c",
  },
];

class CustomFlatListTreinos extends Component {
  constructor(props) {
    super(props);
    this.state = {
      data: mockTreinos,
      modalVisible: false,
      treino: {
        nomeTreino: "A",
        key: "a",
      },
    };
  }

  addTreino=()=>{
    this.props.navigation.navigate('AddTreino')
  }

  goTo(item){ // Aqui, reutilizo o props que define se é aluno ou personal para redirecionar a telas diferentes
    if (this.props.addIcon) {
      this.props.navigation.navigate('AlteraTreinoEspecifico', { treinoKey: item.key, treinoNome: item.nomeTreino })
    } else {
      this.props.navigation.navigate('VisualizaTreinoEspecifico', { treinoKey: item.key, treinoNome: item.nomeTreino })
    }
  }


  render() {
    const items = this.state.data.map(item => {
      return (
        <View style = {styles.flatList}>
          <TouchableOpacity key={item.key} style={styles.itemList} onPress={() => this.goTo(item)}>        
            <Text style={styles.tipoTreino}>{item.nomeTreino}</Text>
          </TouchableOpacity>
        </View>
      ); 
    });

    if (this.props.addIcon) {
      return (
        <SafeAreaView  style={styles.container}> 
          <View>
            <ScrollView>
              <TouchableOpacity style={styles.addTreinoButton} onPress={this.addTreino}>
                <Ionicons name="md-add-circle-outline" size={45} color={Colors.verdeEscuro} />
              </TouchableOpacity>
              {items}
            </ScrollView>   
          </View>
        </SafeAreaView>
      )
    } else { // Aqui é o caso quando o aluno for consumir esse componente, não terá o botão de adicionar
      return (
        <SafeAreaView  style={styles.containerAluno}> 
          <View>
            <ScrollView>
              {items}
            </ScrollView>   
          </View>
        </SafeAreaView>
      )
    }
 
  }
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    width: Dimensions.get('window').width,
    alignItems: 'center',
  },

  containerAluno: {
    justifyContent: 'center',
    width: Dimensions.get('window').width,
    alignItems: 'center',
    marginTop: 50,
  },

  flatList: {
    marginTop: 0, paddingTop: 0, alignItems: 'center',  width: Dimensions.get('window').width,
  },

  addTreinoButton: {
    marginTop: 25,
    marginBottom: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },

  itemList: {
    width: "80%",
    height: 50,
    marginBottom: 25,
    justifyContent: 'center',
    alignItems: "center",
    backgroundColor: "#61892F",
    borderBottomWidth: 0.2,
    borderBottomColor: '#99B378',
    borderRadius: 10,
    elevation: 10,
    shadowOffset: {  width: 0,  height: 10,  },
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOpacity: 1.0,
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

  tipoTreino: {
    color: "#FFF",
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
    color: "#FFF",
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

export default withNavigation(CustomFlatListTreinos);