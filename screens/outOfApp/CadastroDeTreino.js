//import liraries
import React, { Component } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

import window from "../constants/Layout";

import { Ionicons } from "@expo/vector-icons";

// create a component
class CadastroDeTreino extends Component {
  render() {
    return (
      <View style={styles.container}>
        <Text>CadastroDeTreino</Text>

        <TouchableOpacity style={styles.btn}>
          <Ionicons
            name={'md-add'}
            size={46}
            // style={{ marginBottom: -3 }}
            color={
              'white'
            }
          />
          {/* <Text style={styles.btnTxt}>A</Text> */}
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn}>
          <Text style={styles.btnTxt}>B</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn}>
          <Text style={styles.btnTxt}>C</Text>
        </TouchableOpacity>
      </View>
    );
  }
}

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fafafa"
  },
  btn: {
    height: 100,
    width: 100,
    backgroundColor: "#ffa500",
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20
  },
  btnTxt: {
    color: "#fafafa",
    fontSize: 30,
    textAlign: "center"
  }
});

//make this component available to the app
export default CadastroDeTreino;
