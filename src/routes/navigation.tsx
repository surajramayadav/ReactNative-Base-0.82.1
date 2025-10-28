import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Splash from '../screens/boarding/splash/splash';
import HomeTab from './tabs/homeTab';
import Setting from '../screens/settings/setting';
import Filter from '../screens/settings/filter';



const Stack: any = createNativeStackNavigator();

export default function Navigation() {

    const sideLeft = {
        headerShown: false,
        presentation: 'modal',
        animationTypeForReplace: 'push',
        animation: 'slide_from_right'
    }

    const sideRight = {
        headerShown: false,
        presentation: 'modal',
        animationTypeForReplace: 'push',
        animation: 'slide_from_left'
    }

    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerShown: false,
                    gestureEnabled: true,
                }}
                initialRouteName="SplashScreen">
                <Stack.Screen name="SplashScreen" component={Splash} />
                <Stack.Screen name="Home" component={HomeTab} />
                <Stack.Screen name={"Setting"} component={Setting} />
                <Stack.Screen name={"Filter"} component={Filter} />

            </Stack.Navigator>
        </NavigationContainer>
    );
}