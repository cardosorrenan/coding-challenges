import React, { Component } from "react";
import {
  Keyboard,
  Text,
  Image,
  View,
  TextInput,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  StyleSheet
} from "react-native";
import { Button } from "react-native-elements";
import logo from "../../assets/images/logoApp.jpg";
import * as Colors from "../../assets/colors/colors";

export default class LoginScreen extends Component {
  static navigationOptions = {
    title: "Login Personal",
    headerStyle: {
      backgroundColor: Colors.verdeNeon,
    },
    headerTintColor:  Colors.preto,
    headerTitleStyle: {
      fontWeight: "200",
      fontFamily: 'noto-sans',
      color: Colors.preto,
      fontSize: 18,
    },
  };

  constructor() {
    super()
    this.state = {
       nomePersonal: null,
       idPersonal: null,
    }
  }


  goToOptions = () => {
    !this.props.idPersonal ? this.state.idPersonal = "generic id" : null;
    !this.props.nomePersonal ? this.state.nomePersonal = "generic name" : null;
    this.props.navigation.navigate("PersonalOptions", { nomePersonal: this.state.nomePersonal, idPersonal: this.state.idPersonal })
  }

  render() {
    return (
      <KeyboardAvoidingView style={styles.container} behavior="padding">
         <Image source={require('../../assets/images/bgFit.png')} style={styles.backgroundImage} />
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.loginFormView}>
            <Image source={logo} style={styles.logo} />
            <Text style={styles.hello} >Olá, {this.state.nomePersonal}</Text>
            <TextInput
              placeholder="Usuário"
              placeholderColor={Colors.cinzaClaro}
              style={styles.loginFormTextInput}
              onChangeText={(nomePersonal) => this.setState({nomePersonal})}
              value={this.state.nomePersonal}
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
