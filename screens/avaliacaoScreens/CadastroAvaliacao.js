import React, { Component } from "react";
import { 
  Image, 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity,
  Button,
  Platform
} from "react-native";
import window from "../../constants/Layout";
import { Ionicons } from "@expo/vector-icons";
import * as Colors from "../../assets/colors/colors";
import { withNavigation } from 'react-navigation';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import FormComponent from './FormComponent.js'

class CadastroAvaliacao extends Component {
 
  static navigationOptions = {
    title: "Cadastrar Avaliação",
    headerStyle: {
      backgroundColor: Colors.verdeNeon,
    },
    headerTintColor:  Colors.preto,
    headerTitleStyle: {
      fontWeight: "200",
      fontFamily: 'noto-sans',
      color: Colors.preto,
      fontSize: 18,
    },
  };

  constructor(props){
    super(props);
    this.state = {
      aluno: {
        nome: "Italo Alves",
        key: "a",
        plano: "semestral",
        avatar_url: "https://s3.amazonaws.com/uifaces/faces/twitter/adhamdannaway/128.jpg",
      }
    }
  }

  goToChatGeral = () => {
    this.props.navigation.navigate("Chat", { name: this.state.name })
  }

  goToChatPrivado = () => {
    this.props.navigation.navigate("ChatPrivado", { name: this.state.name })
  }

  render() {
    return (
      <KeyboardAwareScrollView enableOnAndroid={true} scrollEnabled={true}>
        <View style={styles.container}>
          <View style={styles.presentation}>
            <Image style={styles.userAvatar} source={{ uri: this.state.aluno.avatar_url }} />
            <View style={styles.dadosContainer}>
              <Text style={styles.userNome}>{this.state.aluno.nome}</Text>
              <Text style={styles.userPlano}>{this.state.aluno.plano}</Text>
            </View>
          </View>
          <FormComponent/>
        </View>
      </KeyboardAwareScrollView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: Colors.branco,
  },

  containerForm: {
    width: window.window.width * 0.85,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: Colors.verdeEscuro,
  },

  presentation: {
    width: window.window.width * 0.6,
    marginVertical: 25,
    flexDirection: "row",
    padding: 25,
    borderRadius: 10,
    backgroundColor: Colors.verdeEscuro,
    elevation: 10,
    shadowOffset: {  width: 0,  height: 10,  },
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOpacity: 1.0,
  },

  userAvatar: {
    borderWidth: 2,
    borderColor: Colors.branco,
    height: window.window.height / 10 - 5,
    width: window.window.height / 10 - 5,
    borderRadius: (window.window.height / 10 - 5) / 2,
    marginRight: 15
  },

  dadosContainer: {
    flexDirection: "column",
  },

  userNome: {
    color: Colors.branco,
    paddingTop: 7,
    fontWeight: "bold",
    fontSize: 16,
    fontFamily: 'maven-pro',
    marginBottom: 5
  },

  userPlano: {
    fontFamily: 'maven-pro',
    color: Colors.branco,
    fontSize: 13
  },

});

export default withNavigation(CadastroAvaliacao);
