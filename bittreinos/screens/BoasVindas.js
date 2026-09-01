//import liraries
import React, { Component } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Image,
  TouchableOpacity,
  ImageBackground
} from "react-native";

import logo from "../assets/images/logoApp.jpg";
import haltere from "../assets/images/haltere.png";
import {Notifications} from 'expo'
import * as Permissions from 'expo-permissions'
import { withNavigation } from 'react-navigation';

import bg from '../assets/images/bgFit.png'

// create a component
class BoasVindas extends Component {

  registerForPushNotifications = async () => {
    //checking for existing permissions
    const { status } = await Permissions.getAsync(Permissions.NOTIFICATIONS, Permissions.CAMERA_ROLL);
    let finalStatus = status;
    console.log(status);
  
    //if no existing permissions, ask user for it
    if (status !== 'granted'){
      const {status } = await Permissions.askAsync(Permissions.NOTIFICATIONS, Permissions.CAMERA_ROLL);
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
      <ImageBackground source={bg} style={styles.container}>
          <Image source={logo} style={styles.logo} />
          <View style={styles.btnContainer}>
            <TouchableOpacity
              style={styles.button}

               onPress={() => this.props.navigation.navigate("LoginAluno")}
              // onPress={() => this.props.navigation.openDrawer()}

            >
              <Text style={styles.nameButton}>Aluno</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.button}
              onPress={() => this.props.navigation.navigate("LoginPersonal")}
            >
              <Text style={styles.nameButton}>Personal</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.bitWorkoutLogo}>
              
              <View style={styles.nameRow}>
                <Text style={styles.bit}>BIT</Text>
                <Text style={styles.workout}>Workout</Text>
              </View>
            </View>
      </ImageBackground>
    );
  }
}
//<Image source={haltere} style={styles.haltere} />}
// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 110,
    marginTop: 0,
    justifyContent: "flex-start",
    alignItems: "center",
    backgroundColor: '#e5e5e5',
  },

  logo: { 
    width: 200,
    height: 200,
    borderRadius: 100,
  },

  button: {
    borderRadius: 5,
    backgroundColor: '#61892F',
    justifyContent: "center",
    alignItems: "center",
    width: 135,
    height: 40,
    marginRight: 17,
    elevation: 10,
    shadowOffset: {  width: 0,  height: 10,  },
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOpacity: 1.0,
  },

  nameButton: {
    fontFamily: 'open-sans',
    fontSize: 16,
    lineHeight: 22,
    color: '#FFFFFF',
  },

  btnContainer: { 
    marginTop: 35,
    flexDirection: "row",
    width: 287, // 135 (button) + 17 (padding) + 135 (button)
  },

  bitWorkoutLogo: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: 100,
  },

  haltere: {
    width: 69,
    height: 41
  },

  nameRow: {
    flex: 1,
    flexDirection: 'row',
    marginTop: 10,
  },

  bit: {
    fontFamily: 'libre-baskerville',
    fontSize: 28,
    lineHeight: 35,
    textAlign: 'center',
    color: '#fff',
    textShadowRadius: 1,
    textShadowOffset: {  width: 2.5,  height: 2.5,  },
    textShadowColor: 'rgba(0, 0, 0, 0.25)',
    opacity: 0.75
  },

  workout: {
    fontFamily: 'pacifico',
    fontSize: 17,
    lineHeight: 37,
    textAlign: 'center',
    color: '#FFF',
    
  },

});

//make this component available to the app
export default withNavigation(BoasVindas);
