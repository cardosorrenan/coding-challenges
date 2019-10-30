//import liraries
import React, { Component } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import CustomFlatListExercicio from '../components/CustomFlatListExercicio';
import { withNavigation } from 'react-navigation';
import { TextInput } from 'react-native-gesture-handler';
import { Button } from "react-native-elements";
import {Dimensions } from "react-native";
// create a component
class AlterarTreinoEspecifico extends Component {
  constructor(props) {
    super(props);
    this.state = {
      //alunoNome: this.props.navigation.state.params.alunoNome
      //alunoKey: this.props.navigation.state.params.alunoKey
      //treinoNome: this.props.navigation.state.params.treinoNome
      //treinoKey: this.props.navigation.state.params.treinoKey
    };
  }
  static navigationOptions = {
    title: "Alterar Treino",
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
          <View style={styles.header}>
            <View style={{justifyContent: "flex-start"}}>
              <Text style={styles.headerText}>Treino</Text>
            </View>
            <Text
              placeholder={this.state.treinoNome}
              placeholderColor={"#d2d2d2"}
              style={styles.loginFormTextInput}
              secureTextEntry={true}
            />  
          </View>
            <ScrollView >
              <View style={{ alignItems: 'center'}}>
                <View style={{width: '80%', marginTop: 25}}>
                  <Text style={styles.containerText}>Exercícios</Text>
                </View>
                <CustomFlatListExercicio />
              </View>      
            </ScrollView>
        </View>
      
    );
  }
}

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5f5f5",
    width: '100%',
    alignItems: 'center',
  },

  header: {
    backgroundColor: "#61892F",
    alignItems: 'center',
    justifyContent: "center",
    height: 140,
    width: Dimensions.get('window').width
  },

  loginButton: {
    borderRadius: 5,
    backgroundColor: '#61892F',
    justifyContent: "center",
    alignItems: "center",
    width: 135,
    height: 60,
    elevation: 10,
    shadowOffset: {  width: 0,  height: 10,  },
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOpacity: 1.0,
    borderWidth: 1,
    borderColor: 'white',
  },

  loginFormTextInput: {
    height: 60,
    width: Dimensions.get('window').width / 1.3,
    fontSize: 14,
    borderRadius: 5,
    backgroundColor: "#fff",
    paddingLeft: 15,
    fontFamily: 'open-sans',
    elevation: 10,
    shadowOffset: {  width: 0,  height: 10,  },
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOpacity: 1.0,
  },

  loginFormView: {
    flex: 1,
    alignItems: 'center',
  },

  headerText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
    fontFamily: 'maven-pro',
    marginBottom: 5,
    width: Dimensions.get('window').width / 1.3,
  },

  containerText: {
    color: "#61892F",
    fontWeight: "bold",
    fontSize: 16,
    fontFamily: 'maven-pro',
    width: Dimensions.get('window').width / 1.3,
  },
});

//make this component available to the app
export default withNavigation(AlterarTreinoEspecifico);
