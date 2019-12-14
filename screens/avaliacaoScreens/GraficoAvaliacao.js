import React, { Component } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import window from "../../constants/Layout";
import * as Colors from "../../assets/colors/colors";
import { withNavigation } from 'react-navigation';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { VictoryBar, VictoryChart, VictoryTheme } from "victory-native";
import Avaliacoes from "./AvaliacoesTeste.js"
import Modal from "react-native-modal";
import { ScrollView } from "react-native-gesture-handler";

const ultimos = Avaliacoes.slice(-4) // Carrega as 4 últimas avaliações

class GraficoAvaliacao extends Component {
  
  static navigationOptions = {
    title: "Gráficos",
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
      modalVisible: false,
      parteCorporal: "peso", // parte corporal serve somente para ser exibido em cima do gráfico
      data:  
        ultimos.map(iterador => ({ 
          dataAvaliacao: iterador.dataAvaliacao, 
          valor: parseInt(iterador["peso"])
        }))
    }
  }

  alteraGrafico = item => { // A função é chamada quando o usuário seleciona outra parte do corpo
    this.setState({ 
      modalVisible: false, 
      parteCorporal: item,
      data: 
        ultimos.map(iterador => ({ 
          dataAvaliacao: iterador.dataAvaliacao, 
          valor: parseInt(iterador[item])
        }))
    })
  }

  render() {
    return (
      <KeyboardAwareScrollView enableOnAndroid={true} scrollEnabled={true}>
        { Object.keys(Avaliacoes).length != 0 ? (
          <View style={styles.container}>
            { console.log("ENTROU2") }
            <Text style={styles.parteCorporal}>{this.state.parteCorporal}</Text>
            <VictoryChart width={Dimensions.get('window').width} theme={VictoryTheme.material}>
            { console.log(ultimos) }
              <VictoryBar 
                data={this.state.data}
                barRatio={0.9}
                domainPadding={{ x: 40 }}
                style={{ data: { fill: Colors.verdeEscuro } }}
                animate={{
                  duration: 2000,
                  onLoad: { duration: 1000 }
                }}
                x="dataAvaliacao"
                y="valor"
              />
            </VictoryChart>   
            <TouchableOpacity style={styles.btn} onPress={() => { this.setState({ modalVisible: true})}}>
              <Text style={styles.btnTxtActions}> Selecionar Exercício </Text>
              <Ionicons style={{marginLeft: 15}} color="#fff" name="md-analytics" size={23} />
            </TouchableOpacity>
            <Modal
              visible={this.state.modalVisible}
              children={    
                <View style={styles.modal}>
                  <ScrollView>
                    <TouchableOpacity style={styles.botaoFechar} onPress={() => { this.setState({ modalVisible: false})}}>
                      <Ionicons name="md-log-out" size={24} color={Colors.branco} />   
                      <Text style={styles.textoFechar}>Voltar</Text> 
                    </TouchableOpacity>
                    <View style={styles.list}>{
                      Object.keys(Avaliacoes[0]).slice(3).map((item) => (
                        <TouchableOpacity 
                          style={styles.itemList} 
                          onPress={() => this.alteraGrafico(item)}>
                          
                          <Text style={styles.itemText}>{item}</Text>
                        </TouchableOpacity>
                      ))
                    }
                    </View>
                  </ScrollView>
                </View>
              } 
            />
          </View>
        ) : (
          <View style={styles.container}>
            <Text style={styles.nada}>Nada a exibir! </Text>
            <Ionicons name="md-sad" size={24} color={Colors.verdeEscuro} /> 
          </View>
        )}
      </KeyboardAwareScrollView> 
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: Colors.branco,
    height: Dimensions.get('window').height,
    textAlign: "center",
  },

  btn: {
    backgroundColor: Colors.verdeEscuro,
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

  btnTxtActions: {
    color: Colors.branco,
    fontFamily: 'open-sans',
    fontSize: 16,
    textAlign: "center",
  },

  modal: {
    backgroundColor: Colors.verdeEscuro,
    alignSelf: "center",
    width: window.window.width - 20,
    height: Dimensions.get('window').height * 0.8,
    padding: 22,
    alignItems: "center",
    borderRadius: 10,
    borderColor: "rgba(0, 0, 0, 0.1)",
  },

  botaoFechar: {
    marginLeft: 2,
    marginRight: 2,
    padding: 5,
    marginLeft: "75%",
    marginBottom: 20,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },

  textoFechar: {
    marginLeft: 10,
    fontSize: 14,
    fontWeight: "300",
    fontFamily: 'maven-pro',
    color: Colors.branco,
    textAlign: "center",
  },

  nada: {
    marginTop: 50,
    marginBottom: 15,
    fontSize: 19,
    fontWeight: "300",
    fontFamily: 'maven-pro',
    color: Colors.verdeEscuro,
    textAlign: "center",
  },
  
  
  list: {
    justifyContent: 'flex-start',
    alignItems: 'center',
  },

  itemList: {
    height: 30,
    textAlign: "center",
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },

  itemText: {
    fontSize: 23,
    fontWeight: "300",
    fontFamily: 'maven-pro',
    color: Colors.branco,
    borderBottomWidth: 1,
    borderBottomColor: Colors.branco,
  },

  parteCorporal: {
    fontSize: 23,
    fontWeight: "300",
    fontFamily: 'maven-pro',
    color: Colors.verdeEscuro,
    borderBottomWidth: 1,
    borderBottomColor: Colors.verdeEscuro,
    marginTop: 35,
  }

});

export default withNavigation(GraficoAvaliacao);
