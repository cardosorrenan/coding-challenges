import React, { Component } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, Dimensions } from 'react-native';
import { withNavigation } from 'react-navigation';
import { TextInput } from 'react-native-gesture-handler';
import { Button } from "react-native-elements";
import { Ionicons } from "@expo/vector-icons";
import * as Colors from "../../assets/colors/colors";
import window from "../../constants/Layout";
import CustomFlatListExercicio from '../../components/CustomFlatListExercicio';

class AddExercicioAluno extends Component {
  constructor(props) {
    super(props);
    this.state = {
      novoTreino: "",
      modalVisible: false,
    };
  }
  
  static navigationOptions = {
    title: "Adicionar um exercício ao treino",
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
      <View style={styles.container}>
        <View style={{justifyContent: "flex-start"}}>
          <Text style={styles.headerTextTop}></Text>
        </View>
        <TouchableOpacity style={styles.loginFormText}>
          <Text style={styles.textTouch}>Pesquisar...</Text>
        </TouchableOpacity>

        <Button
          buttonStyle={styles.loginButton}
          onPress={() => this.props.navigation.navigate("AlteraTreinoEspecifico")}
          title="Ok"
        />
        <Modal
             animationType="slide"
             transparent={false}
          visible={this.state.modalVisible}
          children={
       
            
            <View>
              <View style={styles.modal}>
                
           
                <TouchableOpacity style={styles.botaoModal} onPress={() => { this.setState({ modalVisible: false }); }}>
                  <Ionicons name="md-close" size={24} color={Colors.vermelhoVivo} />
                  <Text style={styles.textoBotaoModal}>Cancelar</Text>
                </TouchableOpacity>
              
              </View>
            </View>
          }
        />
      </View>
    );
  }
}

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#61892F",
    width: '100%',
    alignItems: 'center',
  },

  modal: {

    backgroundColor: Colors.verdeNeon,
    alignSelf: "center",
    width: window.window.width - 20,
    height: 280,
    padding: 22,
    alignItems: "center",
    borderRadius: 4,
    borderColor: "rgba(0, 0, 0, 0.1)",

   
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


  loginFormText: {
   
    paddingTop: 15,
    marginBottom: 20,
    height: 50,
    width: Dimensions.get('window').width / 1.3,
    borderRadius: 5,
    backgroundColor: Colors.branco,
    paddingLeft: 15,
   
    elevation: 10,
    shadowOffset: {  width: 0,  height: 10,  },
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOpacity: 1.0,
  },

  textTouch: {
    fontSize: 14,
    fontWeight: "bold",
    color: Colors.cinzaClaro,
    fontFamily: 'open-sans',
  },



  loginButton: {
    borderRadius: 5,
    backgroundColor: '#61892F',
    justifyContent: "center",
    alignItems: "center",
    width: 180,
    height: 60,
    elevation: 10,
    shadowOffset: {  width: 0,  height: 10,  },
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOpacity: 1.0,
    marginTop: 25,
    borderWidth: 1,
    borderColor: 'white',
  },

  loginFormTextInput: {
    height: 60,
    width: 250,
    fontSize: 14,
    borderRadius: 5,
    backgroundColor: "#fff",
    paddingLeft: 15,
    fontFamily: 'open-sans',
    marginTop: 20,
    elevation: 10,
    shadowOffset: {  width: 0,  height: 10,  },
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOpacity: 1.0,
  },

  loginFormView: {
    flex: 1,
    alignItems: 'center',
  },

});

//make this component available to the app
export default withNavigation(AddExercicioAluno);
