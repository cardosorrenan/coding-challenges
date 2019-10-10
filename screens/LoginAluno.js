import React, { Component } from "react";

import {
  Keyboard,
  Text,
  Image,
  View,
  TextInput,
  TouchableWithoutFeedback,
  Alert,
  KeyboardAvoidingView,
  KeyboardAwareScrollView,
  StyleSheet
} from "react-native";

import { Button } from "react-native-elements";
import logo from "../assets/images/logoApp.jpg";
import window from "../constants/Layout";
import { branco, verdeNeon, cinzaEscuro, verdeEscuro } from "../assets/colors/colors";

export default class LoginScreen extends Component {
  static navigationOptions = {
    title: "Login Aluno",
    headerStyle: {
      backgroundColor: '#86C232',
      
    },
    headerTintColor: '#fff',
    headerTitleStyle: {
      fontFamily: 'noto-sans',
      color: 'white',
      fontSize: 18,

    },
  };

  render() {
    return (
      <KeyboardAvoidingView style={styles.container} behavior="padding">
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        
            <View style={styles.loginFormView}>
              <Image source={logo} style={styles.logo} />
              <TextInput
                placeholder="Usuário"
                placeholderColor={cinzaEscuro}
                style={styles.loginFormTextInput}
              />
              <TextInput
                placeholder="Senha"
                placeholderColor={cinzaEscuro}
                style={styles.loginFormTextInput}
                secureTextEntry={true}
              />
              <Button
                buttonStyle={styles.loginButton}
                onPress={() => {}}
                title="Login"
              />

            </View>

        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: '#454545',
    width: '100%',
  },

  logo: { 
    width: 200,
    height: 200,
    borderRadius: 100,
    marginTop: 20,
    marginBottom: 30,
  },

  loginFormView: {
    flex: 1,
    alignItems: 'center',
  },

  loginFormTextInput: {
    height: 40,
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

  loginButton: {
    borderRadius: 5,
    backgroundColor: '#61892F',
    justifyContent: "center",
    alignItems: "center",
    width: 135,
    height: 40,
    elevation: 10,
    shadowOffset: {  width: 0,  height: 10,  },
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOpacity: 1.0,
    marginTop: 50,
  },

});
