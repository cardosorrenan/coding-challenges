import React, { Component } from "react";

import {
  Keyboard,
  Text,
  View,
  TextInput,
  TouchableWithoutFeedback,
  Alert,
  KeyboardAvoidingView,
  StyleSheet
} from "react-native";

import { Button } from "react-native-elements";

import window from "../constants/Layout";
import { branco, verdeNeon, cinzaEscuro, verdeEscuro } from "../assets/colors/colors";

export default class LoginScreen extends Component {
  static navigationOptions = {
    title: "Login Personal",
    headerStyle: {
      backgroundColor: cinzaEscuro,
    },
    headerTintColor: branco,
  };

  render() {
    return (
      <KeyboardAvoidingView style={styles.containerView} behavior="padding">
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.loginScreenContainer}>
            <View style={styles.loginFormView}>
              <Text style={styles.logoText}>BIT TREINOS</Text>
              <Text style={styles.nameText} >Bem-vindo, Ítalo!</Text>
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
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    );
  }
}

const styles = StyleSheet.create({
  containerView: {
    flex: 1
  },
  loginScreenContainer: {
    flex: 1,
    backgroundColor: cinzaEscuro,
  },
  logoText: {
    fontSize: 40,
    fontWeight: "800",
    marginTop: 150,
    marginBottom: 15,
    textAlign: "center",
    color: verdeNeon
  },
  loginFormView: {
    flex: 1
  },
  loginFormTextInput: {
    height: 43,
    fontSize: 14,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#eaeaea",
    backgroundColor: "#fafafa",
    paddingLeft: 10,
    marginLeft: 15,
    marginRight: 15,
    marginTop: 5,
    marginBottom: 5
  },
  loginButton: {
    backgroundColor: verdeEscuro,
    borderRadius: 5,
    height: 45,
    marginTop: 10,
    marginLeft: 15,
    marginRight: 15,
  },
  fbLoginButton: {
    height: 45,
    marginTop: 10,
    backgroundColor: "transparent"
  },
  nameText: {
      color: branco,
      alignSelf: 'center',
      marginBottom: 10
  }
});
