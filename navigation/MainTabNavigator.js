import {
  createStackNavigator,
  createBottomTabNavigator,
  createDrawerNavigator
} from "react-navigation";

// screens
import BoasVindas from "../screens/BoasVindas";

// screens/personalScreens/
import LoginPersonal from "../screens/personalScreens/LoginPersonal";
import PersonalOptions from "../screens/personalScreens/PersonalOptions";
import Exercicios from '../screens/personalScreens/Exercicios';
import CrudAlunos from "../screens/personalScreens/CrudAlunos";
import CrudTreino from "../screens/personalScreens/CrudTreino";
import AddTreino from "../screens/personalScreens/AddTreino";
import AlteraTreinoEspecifico from "../screens/personalScreens/AlteraTreinoEspecifico";
import AddExercicioAluno from "../screens/personalScreens/AddExercicioAluno";
import AlterarExercicio from '../screens/personalScreens/AlterarExercicio';
import CadastrarExercicios from '../screens/personalScreens/CadastrarExercicios'

// screens/alunoScreens/
import LoginAluno from "../screens/alunoScreens/LoginAluno";
import AlunoOptions from "../screens/alunoScreens/AlunoOptions";
import ExerciciosAluno from "../screens/alunoScreens/ExerciciosAluno";
import DetalhesExercicio from "../screens/alunoScreens/DetalhesExercicio";
import VisualizaTreinoEspecifico from "../screens/alunoScreens/VisualizaTreinoEspecifico";

// screens/chatScreens/
import ChatOptions from "../screens/chatScreens/ChatOptions";
import Chat from '../screens/chatScreens/Chat';
import ChatLogin from '../screens/chatScreens/ChatLogin';
import ChatPrivado from '../screens/chatScreens/ChatPrivado';

// screens/avaliacaoScreens/
import AreaAvaliacao from "../screens/avaliacaoScreens/AreaAvaliacao.js"
import CadastroAvaliacao from "../screens/avaliacaoScreens/CadastroAvaliacao.js"
import ViewAvaliacao from "../screens/avaliacaoScreens/ViewAvaliacao.js"
import AlteraAvaliacaoEspecifico from "../screens/avaliacaoScreens/AlteraAvaliacaoEspecifico.js"
import VisualizaAvaliacaoEspecifico from "../screens/avaliacaoScreens/VisualizaAvaliacaoEspecifico.js"
import GraficoAvaliacao from "../screens/avaliacaoScreens/GraficoAvaliacao.js"

const NavigatorPrincipal = createStackNavigator(
  {
    BoasVindas: BoasVindas,
    LoginPersonal: LoginPersonal,
    PersonalOptions: PersonalOptions,
    CrudAlunos: CrudAlunos,
    CrudTreino: CrudTreino,
    AddTreino: AddTreino,
    AlteraTreinoEspecifico: AlteraTreinoEspecifico,
    AddExercicioAluno: AddExercicioAluno,
    AlterarExercicio: AlterarExercicio,
    LoginAluno: LoginAluno,
    AlunoOptions: AlunoOptions,
    AlunoOptions: AlunoOptions,
    ExerciciosAluno: ExerciciosAluno,
    VisualizaTreinoEspecifico: VisualizaTreinoEspecifico,
    Exercicios: Exercicios,
    ChatOptions: ChatOptions,
    Chat: Chat,
    ChatLogin: ChatLogin,
    ChatPrivado: ChatPrivado,
    DetalhesExercicio: DetalhesExercicio,
    CadastrarExercicios: CadastrarExercicios,
    AreaAvaliacao: AreaAvaliacao,
    CadastroAvaliacao: CadastroAvaliacao,
    ViewAvaliacao: ViewAvaliacao,
    AlteraAvaliacaoEspecifico: AlteraAvaliacaoEspecifico,
    VisualizaAvaliacaoEspecifico:VisualizaAvaliacaoEspecifico,
    GraficoAvaliacao: GraficoAvaliacao
  },
  {
    initialRouteName: "AlunoOptions"
  },
);


export default NavigatorPrincipal;
