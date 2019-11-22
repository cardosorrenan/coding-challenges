import React, { Component } from "react";
import { 
  Image, 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity 
} from "react-native";
import window from "../../constants/Layout";
import { Ionicons } from "@expo/vector-icons";
import * as Colors from "../../assets/colors/colors";
import { withNavigation } from 'react-navigation';

class AlunoOptions extends Component {
 
  static navigationOptions = ({ navigation }) => {
    return {
      title: "Aluno Maromba",
      headerStyle: {
        backgroundColor: Colors.verdeNeon,
      },
      headerTintColor: Colors.branco,
      headerTitleStyle: {
        fontWeight: "200",
        fontFamily: 'noto-sans',
        color: Colors.black,
        fontSize: 18,
      },
      headerLeft: (
        <TouchableOpacity style={{ marginLeft: 20}}>
          <Ionicons name="md-person" size={24} />
        </TouchableOpacity>
      ),
      headerRight: (
        <TouchableOpacity style={{ marginRight: 25}} onPress={() => navigation.navigate("BoasVindas")}>
          <Ionicons name="md-log-out" size={24} />
        </TouchableOpacity>
      ),
    }
  };

  constructor(props){
    super(props);
    this.state = {
      //nomeAluno: this.props.navigation.state.params.nomeAluno,
      keyAluno: "",
    }
  }

  goToChat = () => {
    this.props.navigation.navigate("ChatOptions", { name: this.state.nomeAluno })
  }

  goToExercises = () => {
    this.props.navigation.navigate("ExerciciosAluno", { nomeAluno: this.state.nomeAluno, keyAluno: this.state.keyAluno })
  }

  goToAvaliacao = () => {
    this.props.navigation.navigate("ViewAvaliacao", {
      nomeAluno: this.state.nomeAluno, 
      keyAluno: this.state.keyAluno,
      ehPersonal: false,
    })
  }

  render() {
    return (
      <View style={styles.container}>
        <Image source={require('../../assets/images/bgFit.png')} style={styles.backgroundImage} />
        <View style={styles.botaoRow}>
          <TouchableOpacity style={styles.Botao} onPress={this.goToAvaliacao}>
            <Ionicons style={styles.icon} name="md-analytics" size={56} />
            <View style={styles.botaoBottom}>
              <Text style={styles.textoBotao}>Avaliação Física</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.Botao} onPress={this.goToExercises}>
            <Ionicons style={styles.icon} name="md-bicycle" size={56} />
            <View style={styles.botaoBottom}>
              <Text style={styles.textoBotao}>Exercícios</Text>
            </View>
          </TouchableOpacity>
        </View>
        <View style={styles.botaoRow}>
          <TouchableOpacity style={styles.Botao} onPress={this.goToChat}>
            <Ionicons style={styles.icon} name="md-chatbubbles" size={56} />
            <View style={styles.botaoBottom}>
              <Text style={styles.textoBotao}>Chat</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.BotaoInvisible}/>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.verdeNeon,
  },

  backgroundImage: {
    flex: 1,
    resizeMode: 'contain',
    position: 'absolute',
  },

  botaoRow: {
    flexDirection: "row",
    width: window.window.width,
    height: window.window.height / 3,
    justifyContent: "space-around",
  },

  Botao: {
    width: 140,
    height: 140,
    backgroundColor: Colors.verdeNeon,
    borderRadius: 10,
    justifyContent: "flex-end",
    alignItems: "center",
  },

  BotaoInvisible: {
    width: 140,
    height: 140,
    borderRadius: 10,
    justifyContent: "flex-end",
    alignItems: "center",
  },

  icon: {
    marginBottom: 25,
    color: Colors.preto,
  },

  botaoBottom: {
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: "center",
    backgroundColor: Colors.preto,
    width: 140,
    height: 30,
    paddingBottom: 5,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10
  },

  textoBotao: {
    fontFamily: 'noto-sans',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    color: Colors.branco
  },

});

export default withNavigation(AlunoOptions);
