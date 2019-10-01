//import liraries
import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import CustomFlatListAlunos from '../components/CustomFlatListAlunos';
import {cinzaEscuro, verdeEscuro, branco} from "../assets/colors/colors";

// create a component
class CrudAlunos extends Component {

    static navigationOptions = {
        title: "Lista de Alunos",
        headerStyle: {
          backgroundColor: cinzaEscuro
        },
        headerTintColor: branco
      };


    render() {
        return (
            <View style={styles.container}>
                <CustomFlatListAlunos/>
            </View>
        );
    }
}

// define your styles
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#2c3e50',
    },
});

//make this component available to the app
export default CrudAlunos;
