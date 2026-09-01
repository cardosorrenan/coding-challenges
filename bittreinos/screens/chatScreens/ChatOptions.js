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

class ChatOptions extends Component {
 
  static navigationOptions = {
    title: "Chat",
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
      name: this.props.navigation.state.params.name,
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
      <View style={styles.container}>
        <Image source={require('../../assets/images/bgFit.png')} style={styles.backgroundImage} />
        <View style={styles.botaoColumn}>

          <TouchableOpacity style={styles.Botao} onPress={this.goToChatGeral}>
            <Ionicons style={styles.icon} name="md-chatboxes" size={56} />
            <View style={styles.botaoBottom}>
              <Text style={styles.textoBotao}>Chat Geral</Text>
            </View>
          </TouchableOpacity>
      
          <TouchableOpacity style={styles.Botao} onPress={this.g}>
            <Ionicons style={styles.icon} name="md-key" size={56} />
            <View style={styles.botaoBottom}>
              <Text style={styles.textoBotao}>Chat Privado</Text>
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
    flex: 1,
    resizeMode: 'contain',
    position: 'absolute',
  },

  botaoColumn: {
    flexDirection: "column",
    justifyContent: "flex-start",
    height: window.window.height,
    paddingTop: window.window.height * 0.2,
  },

  Botao: {
    width: window.window.width * 0.65,
    height: 140,
    backgroundColor: Colors.verdeNeon,
    borderRadius: 10,
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: 20,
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
    width: window.window.width * 0.65,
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

export default withNavigation(ChatOptions);
