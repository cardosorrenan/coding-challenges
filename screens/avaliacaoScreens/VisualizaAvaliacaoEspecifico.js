import React, { Component } from "react";
import {
  Text,
  View,
  StyleSheet,
  Dimensions, 
} from "react-native";
import * as Colors from "../../assets/colors/colors";
import window from "../../constants/Layout";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { Table, Row, Rows, Col } from 'react-native-table-component';


export default class VisualizaAvaliacaoEspecifico extends Component {
  constructor(props) {
    super(props);
    this.state = {
      aluno: this.props.navigation.state.params.aluno,
      avaliacao: this.props.navigation.state.params.avaliacao,
      info: [
        ['Ombro'],
        ['Tórax'],
        ['Cintura'],
        ['Abdômen'],
        ['Quadril'],
        ['Braço Direito'],
        ['Braço Esquerdo'],
        ['Antebraço Direito'],
        ['Antebraço Esquerdo'],
        ['Coxa Direita'],
        ['Coxa Esquerda'],
        ['Perna Direta'],
        ['Perna Esquerda'],
        ['Peso'],
        ['Subescapular'],
        ['Abdominal'],
        ['Tricipital'],
        ['Coxa'],
        ['Peitoral'],
        ['Supra Ilíaca'],
        ['Axilar Média'],
        ['% Gordura'],
        ['I.C.Q.'],
        ['Deadlift'],
        ['Agachamento Livre'],
        ['Supino Reto'],
        ['Puxador'],
        ['Abdominal'],
        ['Apoio Frente'],
        ['2400 Metros'],
      ],
      data: [
        [this.props.navigation.state.params.avaliacao.ombro],
        [this.props.navigation.state.params.avaliacao.torax],
        [this.props.navigation.state.params.avaliacao.cintura],
        [this.props.navigation.state.params.avaliacao.abdômen],
        [this.props.navigation.state.params.avaliacao.quadril],
        [this.props.navigation.state.params.avaliacao.bracoDir],
        [this.props.navigation.state.params.avaliacao.bracoEsq],
        [this.props.navigation.state.params.avaliacao.antebracoDir],
        [this.props.navigation.state.params.avaliacao.antebracoEsq],
        [this.props.navigation.state.params.avaliacao.coxaDireita],
        [this.props.navigation.state.params.avaliacao.coxaEsq],
        [this.props.navigation.state.params.avaliacao.pernaDir],
        [this.props.navigation.state.params.avaliacao.pernaEsq],
        [this.props.navigation.state.params.avaliacao.peso],
        [this.props.navigation.state.params.avaliacao.subescap],
        [this.props.navigation.state.params.avaliacao.abdominal],
        [this.props.navigation.state.params.avaliacao.tricipital],
        [this.props.navigation.state.params.avaliacao.coxa],
        [this.props.navigation.state.params.avaliacao.peitoral],
        [this.props.navigation.state.params.avaliacao.supraIlíaca],
        [this.props.navigation.state.params.avaliacao.axilarMedia],
        [this.props.navigation.state.params.avaliacao.percentGordura],
        [this.props.navigation.state.params.avaliacao.icq],
        [this.props.navigation.state.params.avaliacao.deadLift],
        [this.props.navigation.state.params.avaliacao.agachamentoLivre],
        [this.props.navigation.state.params.avaliacao.supinoReto],
        [this.props.navigation.state.params.avaliacao.puxador],
        [this.props.navigation.state.params.avaliacao.abdominal],
        [this.props.navigation.state.params.avaliacao.apoioFrente],
        [this.props.navigation.state.params.avaliacao.metros2400],
      ],
    };
  }

  
  static navigationOptions = {
    title: "Alterar Avaliação",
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
    const state = this.state;
    return (    
      <KeyboardAwareScrollView enableOnAndroid={true} scrollEnabled={true}>
        <View style={styles.container}>
          <View style={styles.header}>
            <View style={{justifyContent: "flex-start"}}>
              <Text style={styles.headerTextTop}>Aluno</Text>
            </View>
            <Text style={styles.loginFormText}>
              {this.state.aluno.nome}
            </Text>

            <View style={{justifyContent: "flex-start"}}>
              <Text style={styles.headerText}>Data da avaliação</Text>
            </View>
            <Text style={styles.loginFormText}>
              {this.state.avaliacao.dataAvaliacao}
            </Text>
           
          </View>

          <Table style={styles.table} borderStyle={{borderWidth: 1, borderColor: Colors.verdeEscuro}}>
            <Col data={state.info} style={styles.data1} textStyle={styles.textData1}/>
            <Col data={state.data} style={styles.data} textStyle={styles.textData}/>
          </Table>

        </View>
      </KeyboardAwareScrollView>
  
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.branco,
    width: '100%',
    alignItems: 'center',
  },

  table: { 
    width: window.window.width* 0.9,
    flexDirection: "row",
    justifyContent: 'center',
    alignItems: "center",
    marginBottom: 35,
  },

  data1: {
    backgroundColor: 'rgba(61, 89, 47, 0.1)',
  },

  textData1: { 
    textAlign: 'center',
    fontFamily: "maven-pro",
    fontSize: 14,
    color: Colors.verdeEscuro,
    padding: 3,
    justifyContent: 'center',
    alignItems: "center",
  },

  textData: { 
    textAlign: 'center',
    fontFamily: "maven-pro",
    fontSize: 14,
    color: Colors.verdeEscuro,
    padding: 3,
    justifyContent: 'center',
    alignItems: "center",
  },

  header: {
    backgroundColor: Colors.verdeEscuro,
    width: window.window.width,
    paddingBottom: 15,
    marginBottom: 25,
    alignItems: 'center',
  },

  headerText: {
    color: Colors.branco,
    fontSize: 16,
    fontFamily: 'maven-pro',
    marginBottom: 5,
    width: Dimensions.get('window').width / 1.3,
  },

  kgText:{
    color: Colors.branco,
    fontWeight: "bold",
    fontSize: 16,
    fontFamily: 'maven-pro',
    marginLeft: 15,
  },

  headerTextTop: {
    color: Colors.branco,
    fontSize: 16,
    fontFamily: 'maven-pro',
    marginTop: 15,
    marginBottom: 5,
    width: Dimensions.get('window').width / 1.3,
  },

  text: {
    color: Colors.verdeEscuro,
    fontSize: 16,
    fontFamily: 'maven-pro',
    marginTop: 15,
    marginBottom: 5,
    width: Dimensions.get('window').width / 1.3,
  },

  loginFormText: {
    width: Dimensions.get('window').width / 1.3,
    height: 45,
    marginBottom: 20,
    paddingTop: 10,
    paddingLeft: 15,
    backgroundColor: Colors.branco,
    borderRadius: 5,
    color: Colors.cinzaEscuro,
    fontSize: 17,
    fontFamily: 'open-sans',
    fontWeight: "bold",
    elevation: 10,
    shadowOffset: {  width: 0,  height: 10,  },
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOpacity: 1.0,
  },

  loginFormTextExercicio: {
    fontSize: 19,
    fontWeight: "bold",
    color: Colors.cinzaClaro,
    paddingTop: 15,
    marginBottom: 20,
    height: 50,
    width: Dimensions.get('window').width / 1.55,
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


  loginFormTextInput: {
    fontSize: 17,
    fontWeight: "bold",
    color: Colors.cinzaEscuro, 
    marginBottom: 20,
    height: 50,
    width: Dimensions.get('window').width / 1.3,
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

  loginFormTextInputCarga: {
    marginLeft: Dimensions.get('window').width * 0.12,
    fontSize: 17,
    fontWeight: "bold",
    color: Colors.cinzaEscuro,
    height: 50,
    width: Dimensions.get('window').width / 1.7,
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

  containerText: {
    color: Colors.verdeEscuro,
    fontWeight: "bold",
    fontSize: 16,
    fontFamily: 'maven-pro',
    width: Dimensions.get('window').width / 1.3,
  },

  btn: {
    backgroundColor: Colors.verdeNeon,
    width: Dimensions.get('window').width * 0.7,
    height: 50,
    borderRadius: 10,
    marginTop: 15,
    marginBottom: 15,
    flexDirection: "row",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    elevation: 15,
    shadowOffset: {  width: 0,  height: 10,  },
    shadowColor: 'rgba(0, 0, 0, 0.4)',
    shadowOpacity: 1.0,
  },

  btnActions: {
    backgroundColor: Colors.vermelhoPanoDePrato,
    width: window.window.width / 3,
    height: 50,
    borderRadius: 10,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    elevation: 15,
    shadowOffset: {  width: 0,  height: 10,  },
    shadowColor: 'rgba(0, 0, 0, 0.4)',
    shadowOpacity: 1.0,
  },

  btnTxt: {
    color: Colors.branco,
    fontFamily: 'open-sans',
    fontSize: 20,
    textAlign: "center"
  },

  btnTxtActions: {
    color: Colors.branco,
    fontFamily: 'open-sans',
    fontSize: 16,
    textAlign: "center",
  },

  btnContainer: {
    width: window.window.width,
    flexDirection: "row",
    height: window.window.height * 0.15,
    justifyContent: "space-around",
  }
});
