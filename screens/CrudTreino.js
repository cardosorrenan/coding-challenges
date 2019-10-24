//import liraries
import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CustomFlatListTreino from '../components/CustomFlatListTreino';
import { withNavigation } from 'react-navigation';

// create a component
class CrudTreino extends Component {
  
  constructor(props) {
    super(props);
    this.state = {
      alunoNome: this.props.navigation.state.params.alunoNome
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
          <Text style={{marginTop: 10}}>{this.state.alunoNome} Teste</Text>
          <CustomFlatListTreino/>
      </View>
    );
  }
}

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
});

//make this component available to the app
export default withNavigation(CrudTreino);
