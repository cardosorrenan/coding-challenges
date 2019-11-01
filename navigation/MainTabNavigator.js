import React from "react";
import { Platform } from "react-native";
import {
  createStackNavigator,
  createBottomTabNavigator,
  createDrawerNavigator
} from "react-navigation";

// components
import TabBarIcon from "../components/TabBarIcon";

// screens
import BoasVindas from "../screens/BoasVindas";

// screens/personalScreens/
import LoginPersonal from "../screens/personalScreens/LoginPersonal";

// screens/alunoScreens/
import LoginAluno from "../screens/alunoScreens/LoginAluno";




import HomeScreen from "../screens/HomeScreen";
import LinksScreen from "../screens/LinksScreen";
import SettingsScreen from "../screens/SettingsScreen";

import CrudAlunos from "../screens/CrudAlunos";
import CrudTreino from "../screens/CrudTreino";
import AddTreino from "../screens/AddTreino";
import PersonalOptions from "../screens/PersonalOptions";
import ChatLogin from '../screens/ChatLogin';
import Chat from '../screens/Chat';
import ChatPrivado from '../screens/ChatPrivado';
import MostrarExercicios from '../screens/MostrarExercicios';
import CadastrarExercicios from '../screens/CadastrarExercicios';
import CadastroDeTreino from '../screens/CadastroDeTreino';
import AlunoOptions from "../screens/AlunoOptions";
import AlteraTreinoEspecifico from "../screens/AlteraTreinoEspecifico";
import AddExercicioAluno from "../screens/AddExercicioAluno";
import ViewExercicios from "../screens/ViewExercicios";

const config = Platform.select({
  web: { headerMode: "screen" },
  default: {}
});

const HomeStack = createStackNavigator(
  {
    Home: HomeScreen
  },
  config
);

HomeStack.navigationOptions = {
  tabBarLabel: "Home",
  tabBarIcon: ({ focused }) => (
    <TabBarIcon
      focused={focused}
      name={
        Platform.OS === "ios"
          ? `ios-information-circle${focused ? "" : "-outline"}`
          : "md-information-circle"
      }
    />
  )
};

HomeStack.path = "";

const LinksStack = createStackNavigator(
  {
    Links: LinksScreen
  },
  config
);

LinksStack.navigationOptions = {
  tabBarLabel: "Links",
  tabBarIcon: ({ focused }) => (
    <TabBarIcon
      focused={focused}
      name={Platform.OS === "ios" ? "ios-link" : "md-link"}
    />
  )
};

LinksStack.path = "";

const SettingsStack = createStackNavigator(
  {
    Settings: SettingsScreen
  },
  config
);

SettingsStack.navigationOptions = {
  tabBarLabel: "Settings",
  tabBarIcon: ({ focused }) => (
    <TabBarIcon
      focused={focused}
      name={Platform.OS === "ios" ? "ios-options" : "md-options"}
    />
  )
};

SettingsStack.path = "";

const tabNavigator = createBottomTabNavigator({
  HomeStack,
  LinksStack,
  SettingsStack
});

const NavigatorPrincipal = createStackNavigator(
  {
    ChatPrivado: ChatPrivado,
    ChatLogin: ChatLogin,
    Chat: Chat,
    BoasVindas: BoasVindas,
    LoginAluno: LoginAluno,
    LoginPersonal: LoginPersonal,
    CrudAlunos: CrudAlunos,
    CrudTreino: CrudTreino,
    PersonalOptions: PersonalOptions,
    MostrarExercicios: MostrarExercicios,
    CadastrarExercicios: CadastrarExercicios,
    CadastroDeTreino: CadastroDeTreino,
    AlunoOptions: AlunoOptions,
    AddTreino: AddTreino,
    AlteraTreinoEspecifico: AlteraTreinoEspecifico,
    AddExercicioAluno: AddExercicioAluno,
    ViewExercicios: ViewExercicios,
    tabNavigator
  },
  {
    initialRouteName: "BoasVindas"
  },
);


tabNavigator.path = "";

export default NavigatorPrincipal;
