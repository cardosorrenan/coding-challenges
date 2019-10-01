//import liraries
import React, { Component } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Image,
  TouchableOpacity
} from "react-native";

import window from "../constants/Layout";
import { branco, verdeNeon, cinzaEscuro } from "../assets/colors/colors";
import logo from "../assets/images/logoApp.jpg";

import {Notifications} from 'expo'

import * as Permissions from 'expo-permissions'

// create a component
class BoasVindas extends Component {

  registerForPushNotifications = async () => {
    //checking for existing permissions
    const { status } = await Permissions.getAsync(Permissions.NOTIFICATIONS);
    let finalStatus = status;
    console.log(status);
  
    //if no existing permissions, ask user for it
    if (status !== 'granted'){
      const {status } = await Permissions.askAsync(Permissions.NOTIFICATIONS);
      finalStatus = status;
    }
  
    //if no permissions exit the function
    if (finalStatus !== 'granted'){
      return;
    }
  
    //get push notification token
    let token = await Notifications.getExpoPushTokenAsync();
    console.log(token);
  }

  componentDidMount(){
    this.registerForPushNotifications();
  }

  static navigationOptions = {
    header: null
  };

  render() {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.container}>
          <Image source={logo} style={styles.logo} />
          <Text style={styles.tituloApp}>Bit Treinos</Text>
          <Text style={styles.nomePersonal}>Ítalo Barbosa Treinamentos</Text>
          <View style={styles.btnContainer}>
            <TouchableOpacity
              style={styles.btnAluno}
              onPress={() => this.props.navigation.navigate("LoginAluno")}
            >
              <Text>Sou Aluno</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.btnPersonal}
              onPress={() => this.props.navigation.navigate("LoginPersonal")}
            >
              <Text>Sou Personal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }
}

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: cinzaEscuro
  },
  tituloApp: {
    color: verdeNeon,
    fontSize: 40,
    marginTop: 30,
    fontWeight: "bold"
  },
  nomePersonal: { color: branco },
  logo: { borderRadius: 15 },
  btnAluno: {
    borderRadius: 10,
    backgroundColor: verdeNeon,
    width: window.window.width / 2 - 20,
    justifyContent: "center",
    alignItems: "center",
    height: 30,
    marginTop: 15,
    marginRight: 5
  },
  btnPersonal: {
    borderRadius: 10,
    backgroundColor: branco,
    width: window.window.width / 2 - 20,
    justifyContent: "center",
    alignItems: "center",
    height: 30,
    marginTop: 15,
    marginLeft: 5
  },
  btnContainer: { flexDirection: "row" }
});

//make this component available to the app
export default BoasVindas;
