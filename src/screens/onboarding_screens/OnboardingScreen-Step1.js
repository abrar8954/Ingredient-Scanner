import { Text, ImageBackground, Image, ScrollView, TouchableOpacity, Platform } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import { fonts, images } from '../../../assets';
import { Icon } from '@rneui/themed';
import auth from '@react-native-firebase/auth';
import * as WebBrowser from 'expo-web-browser';
import * as AppleAuthentication from 'expo-apple-authentication';
import OnboardingScreenStep2 from './OnboardingScreen-Step2';
import { onGoogleButtonPress } from '../../public/helper/globalHelper';
import { UserContext, useUserContext } from '../../contexts/UserContext';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';

WebBrowser.maybeCompleteAuthSession();

const OnboardingScreenStep1 = () => {
    const [initializing, setInitializing] = useState(true);
    const [user, setUser] = useState();
    const { setVisible, setCurrentUserActive, fontsLoaded } = useUserContext();


    const logInApple = async () => {
        try {
            const credential = await AppleAuthentication.signInAsync({
                requestedScopes: [
                    AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
                    AppleAuthentication.AppleAuthenticationScope.EMAIL
                ]
            });
            console.log(credential, ' credential');
        } catch (error) {

        }
    }

    // Handle user state changes
    function onAuthStateChanged(user) {
        console.log('fontsLoaded-----------: ', fontsLoaded);
        if (!user && fontsLoaded) {
            SplashScreen.hideAsync()
        }
        setCurrentUserActive(user);
        setUser(user);
        if (initializing) setInitializing(false);
    }

    useEffect(() => {
        const subscriber = auth().onAuthStateChanged(onAuthStateChanged);
        return subscriber; // unsubscribe on unmount
    }, [fontsLoaded]);


    if (initializing) return null;

    console.log(user, 'useryesyesyes');

    if (!user) {8

        return (
            <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} showsVerticalScrollIndicator={false}>
               {fontsLoaded && <ImageBackground style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }} source={images.loginregisterBack}>

                    <Image source={images.ingredientsScanner130} style={{ marginTop: 335 }} />
                    <Text style={{ fontFamily: 'Urbanist-ExtraBold', fontSize: 30, lineHeight: 39, color: '#1E232C', marginBottom: 53, letterSpacing: -1 }}>Ingredient <Text style={{ fontFamily: fonts.urbanistRegular, fontSize: 30, lineHeight: 39, letterSpacing: -1 }}>Scanner</Text></Text>
                    <Text style={{ fontFamily: fonts.urbanistBold, fontSize: 20, lineHeight: 26, color: '#1E232C', letterSpacing: -1, marginBottom: 17 }}>Login or Register</Text>

                    {Platform.OS === 'android' && (
                        <TouchableOpacity style={{ width: '90%', backgroundColor: '#F2F2F2', height: 60, borderRadius: 40, justifyContent: 'center', alignItems: 'center', marginBottom: 20 }} onPress={() => { onGoogleButtonPress('signIn', setVisible) }}>
                            <Image source={images.googleLogo} style={{}} />
                        </TouchableOpacity>

                    )}

                    {Platform.OS === 'ios' && (
                        <>
                            <TouchableOpacity style={{ width: '90%', backgroundColor: '#F2F2F2', height: 60, borderRadius: 40, justifyContent: 'center', alignItems: 'center', marginBottom: 20 }} onPress={accessToken ? getUserData : () => { promptAsync() }}>
                                <Image source={images.googleLogo} style={{}} />
                            </TouchableOpacity>

                            <TouchableOpacity style={{ width: '90%', backgroundColor: '#000', height: 60, borderRadius: 40, justifyContent: 'center', alignItems: 'center', marginBottom: 15 }} onPress={() => { logInApple() }}>
                                <Icon
                                    name={'apple1'}
                                    type={'antdesign'}
                                    color='#fff'
                                    size={28}

                                />
                            </TouchableOpacity>
                        </>
                    )}
                </ImageBackground>}
            </ScrollView>
        )

    } else {
        return (

            <OnboardingScreenStep2 />
        )
    }
}

export default OnboardingScreenStep1;