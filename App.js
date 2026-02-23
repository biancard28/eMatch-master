import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

import TelaLogin from "./telas/TelaLogin";
import TelaCadastro from "./telas/TelaCadastro";
import TelaDescobrir from "./telas/TelaDescobrir";
import TelaPerfil from "./telas/TelaPerfil";

function App() {
    return (
        <NavigationContainer>  
            <Stack.Navigator>
                <Stack.Screen name="Login" component={TelaLogin} />
                <Stack.Screen name="Cadastro" component={TelaCadastro} />
                <Stack.Screen name="Descobrir" component={TelaDescobrir} />
                <Stack.Screen name="Perfil" component={TelaPerfil} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}

export default App;