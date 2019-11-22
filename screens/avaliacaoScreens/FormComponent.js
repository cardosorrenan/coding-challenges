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
import { withNavigation } from 'react-navigation';

const Form = t.form.Form;

const User = t.struct({ // Aqui eu seto meus campos e o tipo de entrada
  dataCadastro: t.Date,
  ombro: t.maybe(t.Number),
  torax: t.maybe(t.Number),
  cintura: t.maybe(t.Number),
  abdômen: t.maybe(t.Number),
  quadril: t.maybe(t.Number), 
  bracoDir: t.maybe(t.Number), 
  bracoEsq: t.maybe(t.Number), 
  antebracoDir: t.maybe(t.Number), 
  antebracoEsq: t.maybe(t.Number), 
  coxaDireita: t.maybe(t.Number), 
  coxaEsq: t.maybe(t.Number), 
  pernaDir: t.maybe(t.Number), 
  pernaEsq: t.maybe(t.Number), 
  peso: t.maybe(t.Number), 
  subescap: t.maybe(t.Number), 
  abdominal: t.maybe(t.Number), 
  tricipital: t.maybe(t.Number), 
  coxa: t.maybe(t.Number), 
  peitoral: t.maybe(t.Number), 
  supraIlíaca: t.maybe(t.Number), 
  axilarMedia: t.maybe(t.Number), 
  percentGordura: t.maybe(t.Number), 
  icq: t.maybe(t.Number), 
  deadLift: t.maybe(t.Number), 
  agachamentoLivre: t.maybe(t.Number), 
  supinoReto: t.maybe(t.Number), 
  puxador: t.maybe(t.Number), 
  abdominal: t.maybe(t.Number), 
  apoioFrente: t.maybe(t.Number), 
  metros2400: t.maybe(t.Number), 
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
      color: Colors.cinzaEscuro,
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
      color: Colors.vermelhoPanoDePrato,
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
      color: Colors.cinzaEscuro,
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
    }
  },

  stylesheet: formStyles, // Configuro onde que está a folha de estilos do formulário
};


class FormComponent extends Component {

  handleSubmit = () => { // Quando pressionado o botao submit, é enviado ao terminal os dados do forms
    console.log('value: ', this._form.getValue());
  }

  render() {  
    return (
        <View style={styles.containerForm}>
          {this.props.alteraAvaliacao ? 

            
            <Form 
              type={User}
              ref={c => this._form = c}
              options={options}
              value={
                values = {
                  dataCadastro: this.props.alteraAvaliacao.dataCadastro,
                  ombro: this.props.alteraAvaliacao.ombro,
                  torax: this.props.alteraAvaliacao.torax,
                  cintura: this.props.alteraAvaliacao.cintura,
                  abdômen: this.props.alteraAvaliacao.abdômen,
                  quadril: this.props.alteraAvaliacao.quadril,
                  bracoDir: this.props.alteraAvaliacao.bracoDir,
                  bracoEsq: this.props.alteraAvaliacao.bracoEsq,
                  antebracoDir: this.props.alteraAvaliacao.antebracoDir,
                  antebracoEsq: this.props.alteraAvaliacao.antebracoEsq,
                  coxaDireita: this.props.alteraAvaliacao.coxaDireita,
                  coxaEsq: this.props.alteraAvaliacao.coxaEsq,
                  pernaDir: this.props.alteraAvaliacao.pernaDir,
                  pernaEsq: this.props.alteraAvaliacao.pernaEsq,
                  peso: this.props.alteraAvaliacao.peso,
                  subescap: this.props.alteraAvaliacao.subescap,
                  abdominal: this.props.alteraAvaliacao.abdominal,
                  tricipital: this.props.alteraAvaliacao.tricipital,
                  coxa: this.props.alteraAvaliacao.coxa,
                  peitoral: this.props.alteraAvaliacao.peitoral,
                  supraIlíaca: this.props.alteraAvaliacao.supraIlíaca,
                  axilarMedia: this.props.alteraAvaliacao.axilarMedia,
                  percentGordura: this.props.alteraAvaliacao.percentGordura,
                  icq: this.props.alteraAvaliacao.icq,
                  deadLift: this.props.alteraAvaliacao.deadLift,
                  agachamentoLivre: this.props.alteraAvaliacao.agachamentoLivre,
                  supinoReto: this.props.alteraAvaliacao.supinoReto,
                  puxador: this.props.alteraAvaliacao.puxador,
                  abdominal: this.props.alteraAvaliacao.abdominal,
                  apoioFrente: this.props.alteraAvaliacao.apoioFrente,
                  metros2400: this.props.alteraAvaliacao.metros2400,
                }
              }
            />
          : <Form 
              type={User}
              ref={c => this._form = c}
              options={options}
            />
          }
         
            <TouchableOpacity
              style={styles.botao}
              onPress={this.handleSubmit}
            >
              {this.props.alteraAvaliacao ?   
                 <Text style={styles.textoBotao}>Alterar</Text>
              :  <Text style={styles.textoBotao}>Cadastrar</Text> 
              }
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

export default withNavigation(FormComponent);