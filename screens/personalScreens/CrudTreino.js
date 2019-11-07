import React, { Component } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Dimensions, 
} from 'react-native';
import CustomFlatListTreino from '../../components/CustomFlatListTreino';
import { withNavigation } from 'react-navigation';
import * as Colors from "../../assets/colors/colors";

class CrudTreino extends Component {
  constructor(props) {
    super(props);
    this.state = {
      //alunoNome: this.props.navigation.state.params.alunoNome
      //alunoKey: this.props.navigation.state.params.alunoKey
    };
  }

  static navigationOptions = {
    title: "Treinos",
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
        <View style={styles.header}>
          <View style={{justifyContent: "flex-start"}}>
            <Text style={styles.headerText}>Aluno</Text>
          </View>
          <View style={{flexDirection: "row", alignItems: 'center'}}>
            <Text style={styles.loginFormTextInput} secureTextEntry={true}>
              {!this.state.alunoNome ? "generic aluno" : this.state.alunoNome }
            </Text>
          </View>
        </View>
        <View style={{width:'80%', marginTop: 25}}>
          <Text style={styles.containerText}>Treinos</Text>
        </View>
        <CustomFlatListTreino addIcon={true}/>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.branco,
    width: '100%',
    alignItems: 'center',
  },

  header: {
    backgroundColor: Colors.verdeEscuro,
    alignItems: 'center',
    justifyContent: "center",
    height: 140,
    width: Dimensions.get('window').width
  },

  headerText: {
    color: Colors.branco,
    fontWeight: "bold",
    fontSize: 16,
    fontFamily: 'maven-pro',
    marginBottom: 5,
    width: Dimensions.get('window').width / 1.3,
  },

  loginFormTextInput: {
    fontSize: 17,
    fontWeight: "bold",
    color: Colors.cinzaEscuro,
    paddingTop: 15,
    height: 50,
    width: Dimensions.get('window').width / 1.3,
    fontSize: 14,
    borderRadius: 5,
    backgroundColor: Colors.branco,
    paddingLeft: 15,
    fontFamily: 'open-sans',
    elevation: 10,
    shadowOffset: {  width: 0,  height: 10,  },
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOpacity: 1.0,
  },

  containerText: {
    color: Colors.verdeEscuro,
    fontWeight: "bold",
    fontSize: 16,
    fontFamily: 'maven-pro',
    width: Dimensions.get('window').width / 1.3,
  },
});


export default withNavigation(CrudTreino);
