import React, { Component } from "react";
import { Ionicons } from "@expo/vector-icons";
import {
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  Dimensions, 
} from "react-native";

import * as Colors from "../../assets/colors/colors";
import window from "../../constants/Layout";
import { ScrollView } from "react-native-gesture-handler";

export default class AlterarExercicio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      nomeAluno: "aluno0",
      nomeTreino: "treino0",
      nomeExercicio: "exercicio0",
      descricao: "teste0",
      metodo: "teste0",
      serie: "teste0",
      repeticoes: "teste0",
      cadencia: "teste0",
      descanso: "teste0",
      carga: "teste0",
    };
  }

  static navigationOptions = {
    title: "Alterar Exercício",
    headerStyle: {
      backgroundColor: '#86C232',
    },
    headerTintColor: '#000',
    headerTitleStyle: {
      fontWeight: "200",
      fontFamily: 'noto-sans',
      color: '#000',
      fontSize: 18,
    },
  };
 
  render() {
    return (    
      <ScrollView>
        <View style={styles.container}>
          <View style={{justifyContent: "flex-start"}}>
            <Text style={styles.headerTextTop}>Aluno</Text>
          </View>
          <Text style={styles.loginFormText}>
            {this.state.nomeAluno}
          </Text>

          <View style={{justifyContent: "flex-start"}}>
            <Text style={styles.headerText}>Treino</Text>
          </View>
          <Text style={styles.loginFormText}>
            {this.state.nomeTreino}
          </Text>

          <View style={{justifyContent: "flex-start"}}>
            <Text style={styles.headerText}>Exercício</Text>
          </View>
          <View style={{flexDirection: "row", justifyContent: 'center'}}>
            <Text style={styles.loginFormTextExercicio}>
              {this.state.nomeExercicio}
            </Text>
            <TouchableOpacity style={{ marginLeft: 20, marginTop: 5}} onPress={() => navigation.navigate("")}>
              <Ionicons name="md-trash" color={Colors.vermelhoVivo} size={42} />
            </TouchableOpacity> 
          </View>

          <View style={{justifyContent: "flex-start"}}>
            <Text style={styles.headerText}>Método</Text>
          </View>
          <TextInput style={styles.loginFormTextInput}
            onChangeText={(text) => this.setState({metodo: text})}>
            {this.state.metodo}
          </TextInput>

          <View style={{justifyContent: "flex-start"}}>
            <Text style={styles.headerText}>Repetições</Text>
          </View>
          <TextInput style={styles.loginFormTextInput}
            onChangeText={(text) => this.setState({repeticoes: text})}>
            {this.state.repeticoes}
          </TextInput>

          <View style={{justifyContent: "flex-start"}}>
            <Text style={styles.headerText}>Cadência</Text>
          </View>
          <TextInput style={styles.loginFormTextInput}
            onChangeText={(text) => this.setState({cadencia: text})}>
            {this.state.cadencia}
          </TextInput>

          <View style={{justifyContent: "flex-start"}}>
            <Text style={styles.headerText}>Descanso</Text>
          </View>
          <TextInput style={styles.loginFormTextInput}
            onChangeText={(text) => this.setState({descanso: text})}>
            {this.state.descanso}
          </TextInput>

          <View style={{justifyContent: "flex-start"}}>
            <Text style={styles.headerText}>Carga</Text>
          </View>
          <View style={{ marginBottom: 20, flexDirection: "row", alignSelf: "flex-start", alignItems: "center"}}>
            <TextInput style={styles.loginFormTextInputCarga}
              onChangeText={(text) => this.setState({carga: text})}>
              {this.state.carga}
            </TextInput>
            <Text style={styles.kgText}>kg</Text>
          </View>

          <View style={styles.btnContainer}>
            <TouchableOpacity style={styles.btnActions} onPress={() => this.props.navigation.goBack()}>
              <Text style={styles.btnTxtActions}> Cancelar </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnActions} onPress={this.goToAnywhere}>
              <Text style={styles.btnTxtActions}> Salvar </Text>
            </TouchableOpacity>
          </View>

        </View>
      </ScrollView>
  
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.verdeEscuro,
    width: '100%',
    alignItems: 'center',
  },

  header: {
    backgroundColor: Colors.verdeEscuro,
    alignItems: 'center',
    justifyContent: "center",
    height: 140,
    width: Dimensions.get('window').width,
    marginBottom: 25,
  },

  headerText: {
    color: Colors.branco,
    fontWeight: "bold",
    fontSize: 16,
    fontFamily: 'maven-pro',
    marginBottom: 5,
    width: Dimensions.get('window').width / 1.3,
  },

  kgText:{
    color: Colors.branco,
    fontWeight: "bold",
    fontSize: 16,
    fontFamily: 'maven-pro',
    marginLeft: 15,
  },

  headerTextTop: {
    color: Colors.branco,
    fontWeight: "bold",
    fontSize: 16,
    fontFamily: 'maven-pro',
    marginTop: 15,
    marginBottom: 5,
    width: Dimensions.get('window').width / 1.3,
  },

  text: {
    color: Colors.verdeEscuro,
    fontWeight: "bold",
    fontSize: 16,
    fontFamily: 'maven-pro',
    marginTop: 15,
    marginBottom: 5,
    width: Dimensions.get('window').width / 1.3,
  },

  loginFormText: {
    fontSize: 19,
    fontWeight: "bold",
    color: Colors.cinzaClaro,
    paddingTop: 15,
    marginBottom: 20,
    height: 50,
    width: Dimensions.get('window').width / 1.3,
    fontSize: 14,
    borderRadius: 5,
    backgroundColor: Colors.branco,
    paddingLeft: 15,
    fontFamily: 'open-sans',
    elevation: 10,
    shadowOffset: {  width: 0,  height: 10,  },
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOpacity: 1.0,
  },

  loginFormTextExercicio: {
    fontSize: 19,
    fontWeight: "bold",
    color: Colors.cinzaClaro,
    paddingTop: 15,
    marginBottom: 20,
    height: 50,
    width: Dimensions.get('window').width / 1.55,
    fontSize: 14,
    borderRadius: 5,
    backgroundColor: Colors.branco,
    paddingLeft: 15,
    fontFamily: 'open-sans',
    elevation: 10,
    shadowOffset: {  width: 0,  height: 10,  },
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOpacity: 1.0,
  },


  loginFormTextInput: {
    fontSize: 17,
    fontWeight: "bold",
    color: Colors.cinzaEscuro, 
    marginBottom: 20,
    height: 50,
    width: Dimensions.get('window').width / 1.3,
    fontSize: 14,
    borderRadius: 5,
    backgroundColor: Colors.branco,
    paddingLeft: 15,
    fontFamily: 'open-sans',
    elevation: 10,
    shadowOffset: {  width: 0,  height: 10,  },
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOpacity: 1.0,
  },

  loginFormTextInputCarga: {
    marginLeft: Dimensions.get('window').width * 0.12,
    fontSize: 17,
    fontWeight: "bold",
    color: Colors.cinzaEscuro,
    height: 50,
    width: Dimensions.get('window').width / 1.7,
    fontSize: 14,
    borderRadius: 5,
    backgroundColor: Colors.branco,
    paddingLeft: 15,
    fontFamily: 'open-sans',
    elevation: 10,
    shadowOffset: {  width: 0,  height: 10,  },
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOpacity: 1.0,

  },

  containerText: {
    color: Colors.verdeEscuro,
    fontWeight: "bold",
    fontSize: 16,
    fontFamily: 'maven-pro',
    width: Dimensions.get('window').width / 1.3,
  },

  btnActions: {
    backgroundColor: Colors.vermelhoPanoDePrato,
    width: window.window.width / 3,
    height: 50,
    borderRadius: 10,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    elevation: 15,
    shadowOffset: {  width: 0,  height: 10,  },
    shadowColor: 'rgba(0, 0, 0, 0.4)',
    shadowOpacity: 1.0,
  },

  btnTxt: {
    color: Colors.branco,
    fontFamily: 'open-sans',
    fontSize: 20,
    textAlign: "center"
  },

  btnTxtActions: {
    color: Colors.branco,
    fontFamily: 'open-sans',
    fontSize: 16,
    textAlign: "center",
  },

  btnContainer: {
    width: window.window.width,
    flexDirection: "row",
    height: window.window.height * 0.15,
    justifyContent: "space-around",
  }
});
