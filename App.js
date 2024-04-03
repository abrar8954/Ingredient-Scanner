import { StyleSheet, Text, View, Image } from 'react-native';
import { Icon } from '@rneui/themed';
import { images } from './assets';
import NavigationComponent from './src/components/NavigationComponent';
import { useFonts } from 'expo-font';
// import { firebase } from './firebaseConfig'
import { useEffect } from 'react';
// import 'expo-dev-client';
// import { GoogleSignin } from '@react-native-google-signin/google-signin';
import 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import UserContextProvider from './src/contexts/UserContext';
import * as SplashScreen from 'expo-splash-screen';
import Spinner from 'react-native-loading-spinner-overlay';
import LoadingComponent from './src/components/LoadingComponent';
import LocalizationContextProvider from './src/contexts/LocalizationContext';
import FileToBase64Converter from './src/Test';

export default function App() {

  // Keep the splash screen visible while we fetch resources
  // SplashScreen.preventAutoHideAsync();

  return (
    <LocalizationContextProvider>
      <UserContextProvider>
        <SafeAreaView style={{ flex: 1, backgroundColor: '' }}>
          <StatusBar style='light' hidden={true} />
          {/* <View style={{ flex: 1, backgroundColor: '' }}> */}

          <NavigationComponent />
          {/* <LoadingComponent /> */}
          {/* </View> */}
        </SafeAreaView>
      </UserContextProvider>
    </LocalizationContextProvider>
    // <FileToBase64Converter />
  );
}

