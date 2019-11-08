import React, { Component } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import window from "../constants/Layout";
import { Ionicons } from "@expo/vector-icons";
import { withNavigation } from 'react-navigation';
import { Dimensions } from "react-native";

const mockExercicio = [
  {
    nomeExercicio: "exercicio0",
    descricao: "teste0",
    metodo: "teste0",
    serie: "teste0",
    repeticoes: "teste0",
    cadencia: "teste0",
    descanso: "teste0",
    carga: "teste0",
  },
  {
    nomeExercicio: "exercicio1",
    descricao: "teste1",
    metodo: "teste1",
    serie: "teste1",
    repeticoes: "teste1",
    cadencia: "teste1",
    descanso: "teste1",
    carga: "teste1",
  },
  {
    nomeExercicio: "exercicio2",
    descricao: "teste2",
    metodo: "teste2",
    serie: "teste2",
    repeticoes: "teste2",
    cadencia: "teste2",
    descanso: "teste2",
    carga: "teste2",
  },
  {
    nomeExercicio: "exercicio3",
    descricao: "teste3",
    metodo: "teste3",
    serie: "teste3",
    repeticoes: "teste3",
    cadencia: "teste3",
    descanso: "teste3",
    carga: "teste3",
  },
];

class CustomFlatListExercicios extends Component {
  constructor(props) {
    super(props);
    this.state = {
      data: mockExercicio,
      exercicio: {
        nomeExercicio: "exercicio0",
        descricao: "teste0",
        metodo: "teste0",
        serie: "teste0",
        repeticoes: "teste0",
        cadencia: "teste0",
        descanso: "teste0",
        carga: "teste0",
      },   
    };
  }

  addExercicio=()=>{
    this.props.alunoKey ? ( 
      this.props.navigation.navigate('AddExercicioAluno', { keyAluno: this.state.keyAluno } )
    ) : (
      this.props.navigation.navigate('CadastrarExercicios', { exercicioKey: null, exercicioNome: null, exercicioDesc: null } )
    )
  
  }

  alteraExercicio=(item)=>{
    this.props.alunoKey ? (
      this.props.navigation.navigate('AlterarExercicio')
    ) : (
      this.props.navigation.navigate('CadastrarExercicios', { exercicioKey: item.key, exercicioNome: item.nomeExercicio, exercicioDesc: item.descricao})
    )
    
  }

  render() {
    const items = this.state.data.map(item => {
      return (
        <View style = {styles.flatList}>
          <TouchableOpacity key={item.key} style={styles.itemList} onPress={() => this.alteraExercicio(item)}>        
            <Text style={styles.tipoTreino}>{item.nomeExercicio}</Text>
          </TouchableOpacity>
        </View>
      ); 
    });

    if (this.props.addIcon) {
      return (
        <SafeAreaView  style={styles.container}> 
          <View>  
            <TouchableOpacity style={styles.addTreinoButton} onPress={this.addExercicio}>
              <Ionicons name="md-add-circle-outline" size={45} color='#61892F' />
            </TouchableOpacity>
            {items}    
          </View>
        </SafeAreaView>
      );
    } else { // Aqui é o caso quando o aluno for consumir esse componente, não terá o botão de adicionar
      return (
        <SafeAreaView  style={styles.containerAluno}> 
          <View>
            {items}    
          </View>
        </SafeAreaView>
      );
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
    marginTop: 0,
    paddingTop: 0,
    alignItems: 'center',
    width: Dimensions.get('window').width,
  },

  addTreinoButton: {
    marginTop: 10,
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

  

});

export default withNavigation(CustomFlatListExercicios);
