import { View, Text } from 'react-native'
import React from 'react'
import { NavigationContainer, } from '@react-navigation/native';
import { createStackNavigator, } from '@react-navigation/stack';
import OnboardingScreenStep1 from '../screens/onboarding_screens/OnboardingScreen-Step1';
import OnboardingScreenStep2 from '../screens/onboarding_screens/OnboardingScreen-Step2';
import CreateProfile from '../screens/onboarding_screens/CreateProfile';
import Home from '../screens/tab_screens/Home';
import MainScreen from '../screens/MainScreen';
import PersonalDataScreen from '../screens/tab_screens/settings/PersonalDataScreen';
import ChangeLanguageScreen from '../screens/tab_screens/settings/ChangeLanguage';
import AnalyzingScreen from '../screens/scanning_screen/AnalyzingScreen';
import ScanResult from '../screens/scanning_screen/ScanResult';
import AnalyzingProblemScreen from '../screens/scanning_screen/AnalyzingProblemScreen';
import ScanningScreen from '../screens/scanning_screen';

const Stack = createStackNavigator();

const NavigationComponent = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{
                headerShown: false,
                // gestureEnabled: true,

            }} >
                <Stack.Screen name="OnboardingScreenStep1" component={OnboardingScreenStep1} />
                <Stack.Screen name="OnboardingScreenStep2" component={OnboardingScreenStep2} />
                <Stack.Screen name="CreateProfile" component={CreateProfile} />
                <Stack.Screen name="MainScreen" component={MainScreen} />
                <Stack.Screen name="PersonalDataScreen" component={PersonalDataScreen} />
                <Stack.Screen name="ChangeLanguageScreen" component={ChangeLanguageScreen} />
                <Stack.Screen name="AnalyzingScreen" component={AnalyzingScreen} />
                <Stack.Screen name="ScanResult" component={ScanResult} />
                <Stack.Screen name="AnalyzingProblemScreen" component={AnalyzingProblemScreen} />
                <Stack.Screen name="ScanningScreen" component={ScanningScreen} />



            </Stack.Navigator>

        </NavigationContainer>
    )
}

export default NavigationComponent