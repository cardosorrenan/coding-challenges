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

  constructor(props) {
    super(props);
    this.state = {
      // nomePersonal: this.props.navigation.state.params.nomePersonal,
      // idPersonal: this.props.navigation.state.params.idPersonal,
    }
  }

  render() {
    return (
      <View style={styles.container}>
        <CustomFlatListAlunos nomePersonal={this.state.nomePersonal} idPersonal={this.state.idPersonal}/>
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
