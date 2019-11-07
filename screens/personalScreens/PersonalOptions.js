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

export default class PersonalOptions extends Component {

  static navigationOptions = ({ navigation }) => {
    return {
      title: "Personal Maromba",
      headerStyle: {
        backgroundColor: Colors.verdeNeon,
      },
      headerTintColor: Colors.branco,
      headerTitleStyle: {
        fontWeight: "200",
        color: Colors.black,
        fontFamily: 'noto-sans',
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
      //nomePersonal: this.props.navigation.state.params.nomePersonal,
      //idPersonal: this.props.navigation.state.params.idPersonal,
    }
  }

  goToChat = () => {
    this.props.navigation.navigate("ChatOptions", { name: this.state.nomePersonal })
  }

  goToExercises = () => {
    this.props.navigation.navigate("Exercicios")
  }

  goToAlunos = () => {
    this.props.navigation.navigate("CrudAlunos", { nomePersonal: this.state.nomePersonal, idPersonal: this.state.idPersonall })
  }
  

  render() {
    return (
      <View style={styles.container}>
        <Image source={require('../../assets/images/bgFit.png')} style={styles.backgroundImage} />
        <View style={styles.botaoRow}>
          <TouchableOpacity style={styles.Botao} onPress={this.goToAlunos}>
            <Ionicons style={styles.icon} name="ios-body" size={56} />
            <View style={styles.botaoBottom}>
              <Text style={styles.textoBotao}>Alunos</Text>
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
          <TouchableOpacity style={styles.Botao}>
            <Ionicons style={styles.icon} name="md-analytics" size={56} />
            <View style={styles.botaoBottom}>
              <Text style={styles.textoBotao}>Avaliações Físicas</Text>
            </View>
          </TouchableOpacity>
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
    resizeMode: 'contain',
    position: 'absolute',
    height: "100%",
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

  icon: {
    marginBottom: 25,
    color: 'black',
  },

  botaoBottom: {
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: "center",
    backgroundColor: 'black',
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
    color: 'white'
  },

});