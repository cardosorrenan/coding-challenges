import React, { Component } from 'react';
import { View, StyleSheet } from 'react-native';
import CustomFlatListAlunos from '../../components/CustomFlatListAlunos';
import * as Colors from "../../assets/colors/colors";

class CrudAlunos extends Component {

  static navigationOptions = {
    title: "Meus Alunos",
    headerStyle: {
      backgroundColor: Colors.verdeNeon,
    },
    headerTintColor: Colors.preto,
    headerTitleStyle: {
      fontWeight: "200",
      fontFamily: 'noto-sans',
      color: Colors.preto,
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.branco,
  },
});

export default CrudAlunos;
