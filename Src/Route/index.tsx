import * as React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
    SplashScreen,
    LoginScreen
} from '../Container/Screens';
import { Routes } from './RouteNames';
// import { Colors } from '../Constants';
// import { AuthProvider } from '../Utils/Contexts/AuthContext';
// import { KTContext } from '../Utils';

const Stack = createNativeStackNavigator()
export default function App() {
    const [login, setLogin] = React.useState(false);
    const Auth = () => <Stack.Navigator initialRouteName={Routes.Login} screenOptions={{ headerShown: false }}>
        <Stack.Screen name={Routes.Login} component={LoginScreen} />
    </Stack.Navigator>


    const Main = () => <Stack.Navigator initialRouteName={Routes.Splash} screenOptions={{ headerShown: false }}>
        <Stack.Screen name={Routes.Splash} component={SplashScreen} />
    </Stack.Navigator>


    return (
        <NavigationContainer>
            {login ? Main() : Auth()}
        </NavigationContainer>
    );
    // return (
    //     <KTContext.Provider value={{ login, setLogin }}>
    //         <AuthProvider>
    //             <NavigationContainer>
    //                 {login ? Main() : Auth()}
    //             </NavigationContainer>
    //         </AuthProvider>
    //     </KTContext.Provider>
    // );
}

const style = StyleSheet.create({
    icon: {
        height: 20,
        width: 20,
    }
})