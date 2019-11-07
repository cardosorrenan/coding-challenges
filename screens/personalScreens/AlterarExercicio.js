import React, { Component } from "react";
import { Ionicons } from "@expo/vector-icons";
import {
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
} from "react-native";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import CustomFlatListExercicio from '../../components/CustomFlatListExercicio';
import * as ImagePicker from "expo-image-picker";

import * as Colors from "../../assets/colors/colors";
import window from "../../constants/Layout";
import { ScrollView } from "react-native-gesture-handler";

export default class AlterarExercicio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      //alunoNome: this.props.navigation.state.params.alunoNome
      //alunoKey: this.props.navigation.state.params.alunoKey
      //treinoNome: this.props.navigation.state.params.treinoNome
      //treinoKey: this.props.navigation.state.params.treinoKey
    };
  }

  static navigationOptions = {
    title: "Alteração de Exercicios",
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
      <KeyboardAwareScrollView 
      enableAutomaticScroll
      resetScrollToCoords={{ x: 0, y: 0 }}
      extraScrollHeight={60}
      enableOnAndroid={true}
      contentContainerStyle={styles.container}
      >
      <ScrollView>
      <View style={styles.inputMaior}>
        <View>
        <Text style={styles.textTitulo}>Exercício</Text>
        <TextInput style={styles.txtInputLogo} placeholder={"Nome do exercício"} />
       </View>

       <TouchableOpacity style={styles.Botao}>
            <Ionicons style={styles.icon} name="md-arrow-dropright-circle" size={50} />
       </TouchableOpacity>
       <View>
        <Text style={styles.textTitulo}>Método</Text>
        <TextInput style={styles.txtInput} placeholder={"Bi-set"} />
        </View>
      </View>
     
      <View style ={styles.inputMenor}>
      <View>
        <Text style={styles.textTituloMenor}>Série</Text>
        <TextInput
         style={styles.txtInputMenor} placeholder={"3"} 
         keyboardType={"numeric"}
         />
      </View>
      <View>
        <Text style={styles.textTituloMenor}>Repetições</Text>
        <TextInput 
        style={styles.txtInputMenor} placeholder={"10"}
        keyboardType={"numeric"}
        />
      </View>
      <View>
        <Text style={styles.textTituloMenor}>Cadência</Text>
        <TextInput style={styles.txtInputMenor} placeholder={"3"} 
        keyboardType={"numeric"}
        />
      </View>
      <View>
        <Text style={styles.textTituloMenor}>Descanso</Text>
        <TextInput style={styles.txtInputMenor} placeholder={"60"}
        keyboardType={"numeric"}
        />
      </View>
      <View>
        <Text
         style={styles.textTituloMenor}>Carga</Text>
        <TextInput
         style={styles.txtInputMenor} placeholder={"3"}
         keyboardType={"numeric"}
         />
      </View>
     
      </View>         
      <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            width: window.window.width
          }}
        >
      <TouchableOpacity style={styles.btnActions}>
            <Text style={styles.btnTxtActions}> Aplicar alteração </Text>
      </TouchableOpacity>
        </View>
        </ScrollView>
      </KeyboardAwareScrollView>
    
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#61892F",
    justifyContent: "space-around",
    alignItems: "center"
  },

  inputMaior: {
    flexDirection:"row",
    flexWrap: "wrap",
    justifyContent:"flex-start",
    marginLeft: 10,
    marginBottom: 20
  },

  Botao: {
   width: 50,
   height: 50,
   marginTop: 30,
   marginRight: 30,
   borderColor: "#000",
   borderWidth: 1,
   borderRadius:10,
   alignItems: "center",
   justifyContent: "center",
   marginLeft: 10
  },
  icon:{
  
  },

  inputMenor: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap"

  },

  txtInputLogo: {
    width: window.window.width - 120,
    height: 50,
    borderRadius: 10,
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    marginLeft: 20,
    marginBottom: 10
  },
  
  txtInput: {
    width: window.window.width - 60,
    height: 50,
    borderRadius: 10,
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    marginLeft: 20,
  },
  
  txtInputMenor: {
    width: window.window.width/3,
    height: 50,
    borderRadius: 10,
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    marginHorizontal: 30,
    marginVertical: 10 
  },

  textTitulo: {
    marginBottom: 10,
    marginLeft: 30,
    color: "#fff",
    fontWeight: "bold",
  },

  textTituloMenor: {
    marginLeft: 40,
    color: "#fff",
    fontWeight: "bold",
  },
 
  btnActions: {
    backgroundColor: "#61892F",
    width: window.window.width / 2,
    height: 52,
    borderRadius: 10,
    marginTop: 20,
    alignSelf: "center",
    borderColor: Colors.branco,
    borderWidth: 2
  },
  
  btnTxtActions: {
    color: Colors.branco,
    fontSize: 20,
    textAlign: "center",
    padding: 10
  },

});
