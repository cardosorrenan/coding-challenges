//import liraries
import React, { Component } from "react";
import { View, Text, StyleSheet, FlatList, ScrollView } from "react-native";
import Fire from "../../database/FireChat";

// create a component
class ChatPrivado extends Component {
  constructor(props) {
    super(props);
    this.state = {
      users: []
    };
  }



  componentDidMount() {
    Fire.shared.onUser(usuario =>
        this.setState({
          users: usuario
        })
      );
    // console.log(this.state.users);
  }

  render() {
    return (
      <View style={styles.container}>
        <ScrollView style={styles.container}>
          <FlatList
            data={[
              { key: "a" },
              { key: "b" },
              { key: "c" },
            ]}
            renderItem={({ item }) => (
              <Text
                style={{ color: "white", fontSize: 20, textAlign: "center" }}
              >
                {item.key}
              </Text>
            )}
          />
        </ScrollView>
      </View>
    );
  }
}

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2c3e50"
  }
});

//make this component available to the app
export default ChatPrivado;
