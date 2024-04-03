import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import { fonts, images } from '../../../assets'
import { useNavigation } from '@react-navigation/native';
import MainScreen from '../MainScreen';
import { UserContext, useUserContext } from '../../contexts/UserContext';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import * as SplashScreen from 'expo-splash-screen';


const OnboardingScreenStep2 = () => {
    const navigation = useNavigation();
    const { currentUser, setVisible } = useUserContext();
    const [currentUserLang, setCurrentUserLang] = useState('');
    const [currentScreen, setCurrentScreen] = useState('')


    useEffect(() => {

        const cRef = firestore().collection("allUsers").doc(auth()?.currentUser?.uid);

        const subscribe = cRef.onSnapshot(snapshot => {
            console.log("snapshotnew: ", snapshot.data());
            SplashScreen.hideAsync();

            setCurrentUserLang(snapshot.data()?.language);
            if (snapshot.data()?.language) {

                setCurrentScreen('main')
            }
            else {
                setCurrentScreen('onboarding')

            }


        });

        const subscribeDelete = cRef.onSnapshot(snapshot => {

        });

        return () => {
            subscribe();
            subscribeDelete();
        };
    }, []);
    useEffect(() => {
        if (currentScreen) {
            SplashScreen.hideAsync()
        }
    }, [currentScreen])




    console.log('currentUser: ', currentUser);

    if (currentScreen == 'onboarding') {
        return (
            <ScrollView style={{ flex: 1, paddingTop: 36, }} showsVerticalScrollIndicator={false}>
                <View style={{ alignItems: 'center', marginBottom: 45 }}>

                    <Image source={images.ingredientsScanner177} style={{}} />
                    <Text style={{ fontFamily: fonts.urbanistBold, fontSize: 30, lineHeight: 39, color: '#1E232C', marginBottom: 14, letterSpacing: -1 }}>Welcome</Text>
                    <Text style={{ fontFamily: fonts.urbanistMedium, fontSize: 16, lineHeight: 24, color: '#891A1', marginBottom: 51, textAlign: 'center', maxWidth: 383 }}>This app makes it easy to learn about the ingredients in a product you want to buy and the health risks they might have. Just scan the label with the ingredients, and we will tell you about them.</Text>

                    <Image source={images.phoneJar} style={{}} />
                </View>

                <TouchableOpacity style={{ width: '90%', backgroundColor: '#000', height: 60, borderRadius: 40, justifyContent: 'center', alignItems: 'center', position: 'absolute', bottom: 65, alignSelf: 'center' }} onPress={() => { navigation.navigate('CreateProfile') }}>

                    <Text style={{ fontFamily: fonts.urbanistSemiBold, fontSize: 15, lineHeight: 18, color: '#fff', textAlign: 'center' }}>Continue</Text>


                </TouchableOpacity>

            </ScrollView>
        )
    } else if (currentScreen == 'main') {
        return (
            <MainScreen />
        )
    }
}


export default OnboardingScreenStep2;