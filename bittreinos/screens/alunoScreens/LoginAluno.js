import React, { Component } from "react";
import {
  Keyboard,
  Image,
  View,
  TextInput,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  StyleSheet,
  ImageBackground
} from "react-native";
import { Button } from "react-native-elements";
import logo from "../../assets/images/logoApp.jpg";
import * as Colors from "../../assets/colors/colors";
import { withNavigation } from "react-navigation";

class LoginScreen extends Component {
  static navigationOptions = {
    title: "Login Aluno",
    headerStyle: {
      backgroundColor: Colors.verdeNeon
    },
    headerTintColor: Colors.preto,
    headerTitleStyle: {
      fontWeight: "200",
      fontFamily: "noto-sans",
      color: Colors.preto,
      fontSize: 18
    }
  };

  constructor(props) {
    super(props);
    this.state = {
      nomeAluno: ""
    };
  }

  goToOptions = () => {
    this.props.navigation.navigate("AlunoOptions", {
      nomeAluno: this.state.nomeAluno
    });
  };

  render() {
    return (
      <KeyboardAvoidingView style={styles.container} behavior="padding">
        <Image source={require('../../assets/images/bgFit.png')} style={styles.backgroundImage} />
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.loginFormView}>
            <Image source={logo} style={styles.logo} />
            <TextInput
              placeholder="Usuário"
              placeholderColor={Colors.cinzaClaro}
              style={styles.loginFormTextInput}
              onChangeText={nomeAluno => this.setState({ nomeAluno })}
              value={this.state.nomeAluno}
            />
            <TextInput
              placeholder="Senha"
              placeholderColor={Colors.cinzaClaro}
              style={styles.loginFormTextInput}
              secureTextEntry={true}
            />
            <Button
              buttonStyle={styles.loginButton}
              onPress={this.goToOptions}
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
    backgroundColor: Colors.cinzaEscuro,
    width: '100%',
  },

  backgroundImage: {
    resizeMode: 'contain',
    position: 'absolute',
    height: "100%",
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

  hello: {
    fontFamily: 'noto-sans',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    color: 'white'
  },

  loginFormTextInput: {
    height: 40,
    width: 250,
    fontSize: 14,
    borderRadius: 5,
    backgroundColor: Colors.branco,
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
    backgroundColor: Colors.verdeEscuro,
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

export default withNavigation(LoginScreen);
