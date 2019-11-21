import React, { Component } from "react";
import t from 'tcomb-form-native';
import { 
  View, 
  StyleSheet, 
  Text,
  Platform,
  TouchableOpacity
} from "react-native";
import * as Colors from "../../assets/colors/colors";
import window from "../../constants/Layout";
import moment from "moment"

const Form = t.form.Form;

const User = t.struct({ // Aqui eu seto meus campos e o tipo de entrada
  dataCadastro: t.Date,
  ombro: t.maybe(t.Integer),
  torax: t.maybe(t.Integer),
  cintura: t.maybe(t.Integer),
  abdômen: t.maybe(t.Integer),
  quadril: t.maybe(t.Integer), 
  bracoDir: t.maybe(t.Integer), 
  bracoEsq: t.maybe(t.Integer), 
  antebracoDir: t.maybe(t.Integer), 
  antebracoEsq: t.maybe(t.Integer), 
  coxaDireita: t.maybe(t.Integer), 
  coxaEsq: t.maybe(t.Integer), 
  pernaDir: t.maybe(t.Integer), 
  pernaEsq: t.maybe(t.Integer), 
  peso: t.maybe(t.Integer), 
  subescap: t.maybe(t.Integer), 
  abdominal: t.maybe(t.Integer), 
  tricipital: t.maybe(t.Integer), 
  coxa: t.maybe(t.Integer), 
  peitoral: t.maybe(t.Integer), 
  supraIlíaca: t.maybe(t.Integer), 
  axilarMedia: t.maybe(t.Integer), 
  percentGordura: t.maybe(t.Integer), 
  icq: t.maybe(t.Integer), 
  deadLift: t.maybe(t.Integer), 
  agachamentoLivre: t.maybe(t.Integer), 
  supinoReto: t.maybe(t.Integer), 
  puxador: t.maybe(t.Integer), 
  abdominal: t.maybe(t.Integer), 
  apoioFrente: t.maybe(t.Integer), 
  metros2400: t.maybe(t.Integer), 
});  

const formStyles = { // Estilo somente do formulário
  ...Form.stylesheet,
  controlLabel: { // Estilo das label's de cada Textbox
    normal: {
      color: Colors.branco,
      paddingTop: 7,
      fontSize: 16,
      fontFamily: 'maven-pro',
      marginBottom: 5,
    },
    error: {
      color: Colors.vermelhoVivo,
      paddingTop: 7,
      fontSize: 16,
      fontFamily: 'maven-pro',
      marginBottom: 5,
    }
  },
  textbox: {
    normal: {
      backgroundColor: Colors.branco,
      color: Colors.verdeEscuro,
      fontWeight: "bold",
      borderRadius: 5,
      height: 45,
      width: "100%",
      paddingVertical: Platform.OS === "ios" ? 7 : 0,
      paddingLeft: 10,
      fontSize: 19,
      elevation: 10,
      shadowOffset: {  width: 0,  height: 10,  },
      shadowColor: 'rgba(0, 0, 0, 0.25)',
      shadowOpacity: 1.0,
    },
    error: {
      backgroundColor: Colors.branco,
      color: Colors.verdeEscuro,
      fontWeight: "bold",
      borderRadius: 5,
      borderColor: Colors.vermelhoVivo,
      borderWidth: 2,
      height: 45,
      width: "100%",
      paddingVertical: Platform.OS === "ios" ? 7 : 0,
      paddingLeft: 10,
      fontSize: 19,
      elevation: 10,
      shadowOffset: {  width: 0,  height: 10,  },
      shadowColor: 'rgba(0, 0, 0, 0.25)',
      shadowOpacity: 1.0,
    }
  },
  dateValue: { // Estilo da data
    normal: {
      color: Colors.verdeEscuro,
      borderRadius: 5,
      backgroundColor: Colors.branco,
      textAlign: "center",
      borderWidth: 2,
      borderColor: Colors.branco,
      paddingTop: 10,
      height: 45,
      fontSize: 16,
      padding: 7,
      fontFamily: 'open-sans',
      elevation: 10,
      shadowOffset: {  width: 0,  height: 10,  },
      shadowColor: 'rgba(0, 0, 0, 0.25)',
      shadowOpacity: 1.0,
    }
  },
}

const options = {
  fields: {
    ombro: {
      label: "Ombro"
    },
    torax:  {
      label: "Tórax"
    },
    cintura:  {
      label: "Cintura"
    },
    abdômen:  {
      label: "Abdômen"
    },
    quadril:  {
      label: "Quadril"
    }, 
    bracoDir:  {
      label: "Braço D"
    }, 
    bracoEsq:  {
      label: "Braço E"
    }, 
    antebracoDir:  {
      label: "Antebr. D"
    }, 
    antebracoEsq:  {
      label: "Antebr. E"
    }, 
    coxaDireita:  {
      label: "Coxa D"
    }, 
    coxaEsq:  {
      label: "Coxa E"
    }, 
    pernaDir:  {
      label: "Perna D"
    }, 
    pernaEsq:  {
      label: "Perna E"
    }, 
    peso:  {
      label: "PESO"
    }, 
    subescap:  {
      label: "Subescap."
    }, 
    abdominal:  {
      label: "Abdominal"
    }, 
    tricipital:  {
      label: "Tricipital"
    }, 
    coxa:  {
      label: "Coxa"
    }, 
    peitoral:  {
      label: "Peitoral"
    }, 
    supraIlíaca:  {
      label: "Supra ilíaca"
    }, 
    axilarMedia:  {
      label: "Axilar-media"
    }, 
    percentGordura:  {
      label: "% gordura"
    }, 
    icq:  {
      label: "I.C.Q."
    }, 
    deadLift:  {
      label: "Dead Lift"
    }, 
    agachamentoLivre:  {
      label: "Agachamento Livre"
    }, 
    supinoReto:  {
      label: "Supino Reto"
    }, 
    puxador:  {
      label: "Puxador"
    }, 
    abdominal:  {
      label: "Abdominal"
    }, 
    apoioFrente:  {
      label: "Apoio de frente"
    }, 
    metros2400:  {
      label: "2.400 metros"
    }, 
    dataCadastro: {
      mode: 'date',
      label: 'Data (Clique para alterar)',
      error: '',
      config: {
        format: (date) => { // Exibo na tela nesse formato
          return moment(date).format('DD / MM / YYYY');
        },
      }
    },
  },
  stylesheet: formStyles, // Configuro onde que está a folha de estilos do formulário
};

export default class FormComponent extends Component {

  handleSubmit = () => { // Quando pressionado o botao submit, é enviado ao terminal os dados do forms
    const value = this._form.getValue(); // mano, precisa ser enviado naquele padrao DD-MM-YYYY mas ta foda
    console.log('value: ', value);
  }

  render() {
    return (
     
        <View style={styles.containerForm}>
          <Form 
            type={User}
            ref={c => this._form = c}
            options={options}
          />
          <TouchableOpacity
            style={styles.botao}
            onPress={this.handleSubmit}
          >
            <Text style={styles.textoBotao}>Cadastrar</Text>
          </TouchableOpacity>
        </View>
    
    );
  }

}

const styles = StyleSheet.create({
  containerForm: {
    width: window.window.width * 0.85,
    justifyContent: 'center',
    padding: 20,
    borderRadius: 10,
    backgroundColor: Colors.verdeEscuro,
    marginBottom: 30,
  },

  botao: {
    marginTop: 25,
    textAlign: "center",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: 75,
    backgroundColor: Colors.verdeNeon,
    borderRadius: 10,
    elevation: 10,
    shadowOffset: {  width: 0,  height: 10,  },
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOpacity: 1.0,
  },

  textoBotao: {
    color: Colors.branco,
    fontSize: 19,
    fontFamily: "maven-pro",
    fontWeight: "700",
  },
});

