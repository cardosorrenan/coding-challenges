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

class AreaAvaliacao extends Component {
 
  static navigationOptions = {
    title: "Avaliação Física",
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

  goToView = () => {
    this.props.navigation.navigate("ViewAvaliacao", { 
      name: this.state.name,  
      ehPersonal: true,
    })
  }

  goToCadastro = () => {
    this.props.navigation.navigate("CadastroAvaliacao", { name: this.state.name })
  }

  render() {
    return (
      <View style={styles.container}>
        <Image source={require('../../assets/images/bgFit.png')} style={styles.backgroundImage} />

        <View style={styles.presentation}>
          <Image 
            style={styles.userAvatar} 
            source={{ uri: this.state.aluno.avatar_url }}
          />
          <View style={styles.dadosContainer}>
            <Text style={styles.userNome}>{this.state.aluno.nome}</Text>
            <Text style={styles.userPlano}>{this.state.aluno.plano}</Text>
          </View>
        </View>
        
        <View style={styles.botaoColumn}>
          <TouchableOpacity style={styles.Botao} onPress={this.goToView}>
            <Ionicons style={styles.icon} name="md-analytics" size={56} />
            <View style={styles.botaoBottom}>
              <Text style={styles.textoBotao}>Visualizar Avaliações</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.Botao} onPress={this.goToCadastro}>
            <Ionicons style={styles.icon} name="md-add-circle-outline" size={56} />
            <View style={styles.botaoBottom}>
              <Text style={styles.textoBotao}>Cadastrar Avaliação</Text>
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

    alignItems: "center",
    backgroundColor: Colors.verdeNeon,
  },

  backgroundImage: {
    flex: 1,
    resizeMode: 'contain',
    position: 'absolute',
  },

  botaoColumn: {
    flexDirection: "column",
    justifyContent: "flex-start",
    marginTop: 30,
  },

  Botao: {
    width: window.window.width * 0.5,
    height: 140,
    backgroundColor: Colors.verdeNeon,
    borderRadius: 10,
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: 20,
    elevation: 10,
    shadowOffset: {  width: 0,  height: 10,  },
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOpacity: 1.0,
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
    width: window.window.width * 0.5,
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

export default withNavigation(AreaAvaliacao);
