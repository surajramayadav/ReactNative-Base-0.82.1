import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../../screens/home/home';
import useThemeColors from '../../hooks/useThemeColors';
import GradientIcon from '../../components/icon/GradientIcon';
import Vector from '../../components/icon/vector';
import { Color } from '../../constant/color';


const Tab = createBottomTabNavigator();

export default function HomeTab() {
    const { txt, isDark } = useThemeColors()
    return (
        <Tab.Navigator initialRouteName="HomeTab"
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarStyle: { backgroundColor: isDark ? Color.black : Color.white },
                tabBarInactiveTintColor: txt
            }} >
            <Tab.Screen name="HomeTab" component={Home}
                options={{
                    tabBarIcon: ({ color, size, focused }) => (
                        focused ?
                            <GradientIcon name="grid" icon="Ionicons" size={size} color={color} />
                            :
                            <Vector name='grid-outline' icon='Ionicons' size={size} color={color} />
                    ),

                }} />


            <Tab.Screen name="Explore" component={Home}
                options={{
                    tabBarIcon: ({ color, size, focused }) => (
                        focused ?
                            <GradientIcon name="heart" icon="AntDesign" size={size} color={color} />
                            :
                            <Vector name='hearto' icon='AntDesign' size={size} color={color} />

                    ),

                }} />

            <Tab.Screen name="Message" component={Home}
                options={{
                    tabBarIcon: ({ color, size, focused }) => (
                        focused ?
                            <GradientIcon name="chatbubble-ellipses" icon="Ionicons" size={size} color={color} />
                            :
                            <Vector name='chatbubble-ellipses-outline' icon='Ionicons' size={size} color={color} />
                    ),

                }} />
            <Tab.Screen name="Profile" component={Home}
                options={{
                    tabBarIcon: ({ color, size, focused }) => (
                        focused ?
                            <GradientIcon name="user" icon="FontAwesome" size={size} color={color} />
                            :
                            <Vector name='user-o' icon='FontAwesome' size={size} color={color} />
                    ),

                }} />



        </Tab.Navigator>

    )
}