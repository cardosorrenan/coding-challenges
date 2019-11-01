import React from "react";
import {
  StyleSheet,
  TextInput, // 1. <- Add this
  View,
  TouchableOpacity,
  Text
} from "react-native";

export default class Main extends React.Component {
  state = { name: "" }; // 2. <- Add the component state

  static navigationOptions= {
    title: 'Chat'
  }

  onChangeText = name => this.setState({ name }); // 1.

  chatEmGrupo = () => {
    // 1.
    this.props.navigation.navigate("Chat", { name: this.state.name });
  };

  chatPrivado = () => {
    // 1.
    this.props.navigation.navigate("ChatPrivado");
  };

  render() {
    return (
      <View>
        <Text style={styles.title}>Digite o seu nome:</Text>
        <TextInput
          onChangeText={this.onChangeText}
          style={styles.nameInput}
          placeHolder="John Cena"
          value={this.state.name}
        />

        <View style={{ flexDirection: "row", justifyContent: 'space-around' }}>
          <TouchableOpacity onPress={this.chatEmGrupo} style={styles.btn}>
            <Text style={styles.buttonText}>Entrar</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={this.chatPrivado} style={styles.btn}>
            <Text style={styles.buttonText}>Chat Privado</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }
}

const offset = 24;
const styles = StyleSheet.create({
  nameInput: {
    // 3. <- Add a style for the input
    height: offset * 2,
    margin: offset,
    paddingHorizontal: offset,
    borderColor: "#111111",
    borderWidth: 1
  },
  title: {
    // 4.
    marginTop: offset,
    marginLeft: offset,
    fontSize: offset
  },
  btn: {
    width: 100,
    height: 50,
    backgroundColor: "white",
    borderColor: "blue",
    borderWidth: 1,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
    margin: offset
  },
  buttonText: {
    // 5.
    //
    fontSize: 20,
     textAlign: 'center',
  }
});
