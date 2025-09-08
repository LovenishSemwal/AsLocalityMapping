import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { LocationProvider } from './context/LocationContext';
import LoginScreen from "./component/LoginScreen"
import DataScreen from "./component/DataScreen"
import Dashboard from "./component/Dashboard"
import Question1 from "./component/Question1"
import Question2 from "./component/Question2"
import Question3 from "./component/Question3"
import Question4 from "./component/Question4"
import Question5 from "./component/Question5"
import Question6 from "./component/Question6"
import Question7 from "./component/Question7"
import Question8 from "./component/Question8"
import Question9 from "./component/Question9"
import Question10 from "./component/Question10"
import Question11 from "./component/Question11"
import Question12 from "./component/Question12"
import Question13 from "./component/Question13"
import Question14 from "./component/Question14"
import Question15 from "./component/Question15"
import Question16 from "./component/Question16"
import Question17 from "./component/Question17"
import Question18 from "./component/Question18"
import Question19 from "./component/Question19"
import Question20 from "./component/Question20"
import Question21 from "./component/Question21"
import Question22 from "./component/Question22"
import Question23 from "./component/Question23"
import Question24 from "./component/Question24"
import Question25 from "./component/Question25"
import Question26 from "./component/Question26"
import Question27 from "./component/Question27"
import Question28 from "./component/Question28"




const Stack = createNativeStackNavigator();


export default function App() {
  return (
    <LocationProvider>
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Login'>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="DataScreen" component={DataScreen} />
        <Stack.Screen name="Dashboard" component={Dashboard}
          options={{ headerBackVisible: false }} 
          />
        <Stack.Screen name="Question1" component={Question1} />
        <Stack.Screen name="Question2" component={Question2} />
        <Stack.Screen name="Question3" component={Question3} />
        <Stack.Screen name="Question4" component={Question4} />
        <Stack.Screen name="Question5" component={Question5} />
        <Stack.Screen name="Question6" component={Question6} />
        <Stack.Screen name="Question7" component={Question7} />
        <Stack.Screen name="Question8" component={Question8} />
        <Stack.Screen name="Question9" component={Question9} />
        <Stack.Screen name="Question10" component={Question10} />
        <Stack.Screen name="Question11" component={Question11} />
        <Stack.Screen name="Question12" component={Question12} />
        <Stack.Screen name="Question13" component={Question13} />
        <Stack.Screen name="Question14" component={Question14} />
        <Stack.Screen name="Question15" component={Question15} />
        <Stack.Screen name="Question16" component={Question16} />
        <Stack.Screen name="Question17" component={Question17} />
        <Stack.Screen name="Question18" component={Question18} />
        <Stack.Screen name="Question19" component={Question19} />
        <Stack.Screen name="Question20" component={Question20} />
        <Stack.Screen name="Question21" component={Question21} />
        <Stack.Screen name="Question22" component={Question22} />
        <Stack.Screen name="Question23" component={Question23} />
        <Stack.Screen name="Question24" component={Question24} />
        <Stack.Screen name="Question25" component={Question25} />
        <Stack.Screen name="Question26" component={Question26} />
        <Stack.Screen name="Question27" component={Question27} />
        <Stack.Screen name="Question28" component={Question28} />
        
      </Stack.Navigator>

    </NavigationContainer>
    </LocationProvider>
  )

}
