import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "../screens/Home";
import CreateForm from "../screens/CreateForm";

const Stack = createNativeStackNavigator();

export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Home} options={{ title: "Formulários" }} />
        <Stack.Screen name="CreateForm" component={CreateForm} options={{ title: "Criar Formulário" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
