import React, { Component } from 'react';
import { View,  StyleSheet } from 'react-native';
import { withNavigation } from 'react-navigation';
import { TextInput } from 'react-native-gesture-handler';
import { Button } from "react-native-elements";
import * as Colors from "../../assets/colors/colors";

class AddTreino extends Component {
  constructor(props) {
    super(props);
    this.state = {
      novoTreino: "",
    };
  }

  static navigationOptions = {
    title: "Adicionar Treino",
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
        <TextInput
          placeholder="Novo treino..."
          placeholderColor={Colors.cinzaClaro}
          style={styles.loginFormTextInput}
          secureTextEntry={true}
        />
        <Button
          buttonStyle={styles.loginButton}
          onPress={() => this.props.navigation.navigate("CrudTreino")}
          title="Adicionar"
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.verdeEscuro,
    width: '100%',
    alignItems: 'center',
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
    marginTop: 25,
    borderWidth: 1,
    borderColor: Colors.branco,
  },

  loginFormTextInput: {
    height: 60,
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

  loginFormView: {
    flex: 1,
    alignItems: 'center',
  },

});

//make this component available to the app
export default withNavigation(AddTreino);
