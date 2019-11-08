import React, { Component } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import CustomFlatListExercicio from "../../components/CustomFlatListExercicio"
import { withNavigation } from 'react-navigation';
import { Ionicons } from "@expo/vector-icons";
import * as Colors from "../../assets/colors/colors";

class AlterarTreinoEspecifico extends Component {
  constructor(props) {
    super(props);
    this.state = {
      //alunoNome: this.props.navigation.state.params.alunoNome
      //alunoKey: this.props.navigation.state.params.alunoKey
      //treinoNome: this.props.navigation.state.params.treinoNome
      //treinoKey: this.props.navigation.state.params.treinoKey
    };
  }

  static navigationOptions = {
    title: "Visualizar Treino",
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
            <Text style={styles.headerText}>Treino</Text>
          </View>
          <View style={{flexDirection: "row", alignItems: 'center'}}>
            <Text
              placeholder={this.state.treinoNome}
              placeholderColor={Colors.cinzaClaro}
              style={styles.loginFormTextInput}
              secureTextEntry={true}
            >
            { !this.state.treinoNome ? "generic treino" : this.state.treinoNome }
            </Text>
            <TouchableOpacity style={{ marginLeft: 20}} onPress={() => navigation.navigate("")}>
              <Ionicons name="md-trash" color={Colors.vermelhoVivo} size={42} />
            </TouchableOpacity> 
          </View>
        </View>
          <ScrollView >
            <View style={{ alignItems: 'center'}}>
              <View style={{width: '80%', marginTop: 25}}>
                <Text style={styles.containerText}>Exercícios</Text>
              </View>
              <CustomFlatListExercicio addIcon={true} alunoKey={true} />
            </View>      
          </ScrollView>
      </View>
    );
  }
}

// define your styles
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

  loginButton: {
    borderRadius: 5,
    backgroundColor: Colors.verdeEscuro,
    justifyContent: "center",
    alignItems: "center",
    width: 135,
    height: 60,
    elevation: 10,
    shadowOffset: {  width: 0,  height: 10,  },
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOpacity: 1.0,
    borderWidth: 1,
    borderColor: Colors.branco,
  },

  loginFormTextInput: {
    fontSize: 17,
    fontWeight: "bold",
    color: Colors.cinzaEscuro,
    paddingTop: 15,
    height: 50,
    width: Dimensions.get('window').width / 1.6,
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

  loginFormView: {
    flex: 1,
    alignItems: 'center',
  },

  headerText: {
    color: Colors.branco,
    fontWeight: "bold",
    fontSize: 16,
    fontFamily: 'maven-pro',
    marginBottom: 5,
    width: Dimensions.get('window').width / 1.3,
  },

  containerText: {
    color: Colors.verdeEscuro,
    fontWeight: "bold",
    fontSize: 16,
    fontFamily: 'maven-pro',
    width: Dimensions.get('window').width / 1.3,
  },
});

export default withNavigation(AlterarTreinoEspecifico);
