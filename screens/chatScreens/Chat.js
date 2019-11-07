import React, { Component } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Keyboard
} from "react-native";
import Fire from "../../database/FireChat";
import { GiftedChat, Send } from "react-native-gifted-chat";
import { Ionicons } from "@expo/vector-icons";
import * as Colors from "../../assets/colors/colors";

function renderSend(props) {
  return (
    <Send {...props}>
      <View style={{ marginRight: 10, marginBottom: 5 }}>
        <Ionicons
          name={"ios-send"}
          size={26}
          // style={{ marginBottom:  }}
          color={"#39ff14"}
        />
      </View>
    </Send>
  );
}

class Chat extends Component {
  static navigationOptions = {
    title: "Chat Geral",
    headerStyle: {
      backgroundColor: Colors.verdeNeon,
    },
    headerTintColor: Colors.preto,
    headerTitleStyle: {
      fontWeight: "200",
      fontFamily: 'noto-sans',
      color: Colors.preto,
      fontSize: 18,
    },
  };
  // 1.
  componentDidMount() {
    Fire.shared.on(message =>
      this.setState(previousState => ({
        messages: GiftedChat.append(previousState.messages, message)
      }))
    );
  } // 2.
  componentWillUnmount() {
    Fire.shared.off();
  }

  static navigationOptions = ({ navigation }) => ({
    title: (navigation.state.params || {}).name || "Chat!"
  }); // 3.

  state = {
    messages: []
  };

  get user() {
    // Return our name and our UID for GiftedChat to parse
    return {
      name: this.props.navigation.state.params.name,
      _id: Fire.shared.uid
    };
  }

  render() {
    return (
      <View style={styles.chat}>
        <GiftedChat
          messages={this.state.messages}
          onSend={Fire.shared.send}
          user={this.user}
          alwaysShowSend
          renderUsernameOnMessage
          placeholder={"Digite aqui..."}
          renderSend={renderSend}
        />
        <KeyboardAvoidingView
          behavior={"padding"}
          keyboardVerticalOffset={80}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  chat: {
    flex: 1
  }
});
export default Chat;
