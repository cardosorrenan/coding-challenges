//import liraries
import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CustomFlatListTreino from '../components/CustomFlatListTreino';
import { withNavigation } from 'react-navigation';
import { TextInput } from 'react-native-gesture-handler';
import { Button } from "react-native-elements";
// create a component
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
          <TextInput
                placeholder="Novo treino..."
                placeholderColor={"#d2d2d2"}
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

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#61892F",
    width: '100%',
    alignItems: 'center',
  },
  loginButton: {
    borderRadius: 5,
    backgroundColor: '#61892F',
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
    borderColor: 'white',
  },

  loginFormTextInput: {
    height: 60,
    width: 250,
    fontSize: 14,
    borderRadius: 5,
    backgroundColor: "#fff",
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
