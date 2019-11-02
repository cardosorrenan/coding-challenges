//import liraries
import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CustomFlatListExercicio from '../components/CustomFlatListExercicio';
import { withNavigation } from 'react-navigation';

// create a component
class AlunoExercicios extends Component {
  
  constructor(props) {
    super(props);
    this.state = {
      //alunoNome: this.props.navigation.state.params.alunoNome
      //alunoKey: this.props.navigation.state.params.alunoKey
    };
  }

  static navigationOptions = {
    title: "Exercicios",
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
          <Text style={{marginTop: 14}}>{this.state.alunoNome}</Text>
          <CustomFlatListExercicio/>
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
export default withNavigation(AlunoExercicios);
