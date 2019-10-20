//import liraries
import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import CustomFlatListAlunos from '../components/CustomFlatListAlunos';
import {cinzaEscuro, verdeEscuro, branco} from "../assets/colors/colors";

// create a component
class CrudAlunos extends Component {

  static navigationOptions = {
    title: "Meus Alunos",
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
          <CustomFlatListAlunos/>
      </View>
    );
  }
}

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
});

//make this component available to the app
export default CrudAlunos;
