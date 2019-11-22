import React, { Component } from "react";
import { 
  Image, 
  View, 
  Text, 
  StyleSheet, 
} from "react-native";
import window from "../../constants/Layout";
import * as Colors from "../../assets/colors/colors";
import { withNavigation } from 'react-navigation';
import CustomFlatListAvaliação from '../../components/CustomFlatListAvaliacao'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'

class ViewAvaliacao extends Component {
 
  static navigationOptions = {
    title: "Visualizar Avaliações",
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
      ehPersonal: this.props.navigation.state.params.ehPersonal,
      aluno: this.props.navigation.state.params.aluno,
    }
  }

  render() {
    return (
      <KeyboardAwareScrollView enableOnAndroid={true} scrollEnabled={true}>
        <View style={styles.container}>

          {this.state.ehPersonal ? 
            <View style={styles.presentation}>
              <Image style={styles.userAvatar} source={{ uri: this.state.aluno.avatar_url }} />
              <View style={styles.dadosContainer}>
                <Text style={styles.userNome}>{this.state.aluno.nome}</Text>
                <Text style={styles.userPlano}>{this.state.aluno.plano}</Text>
              </View>
            </View>
          : null }
          
          <CustomFlatListAvaliação aluno={this.state.aluno} ehPersonal={this.state.ehPersonal}/>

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

  presentation: {
    width: window.window.width * 0.6,
    marginVertical: 25,
    flexDirection: "row",
    padding: 25,
    marginBottom: 25,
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

export default withNavigation(ViewAvaliacao);
