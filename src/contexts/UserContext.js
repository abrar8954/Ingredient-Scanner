import React, { useState, useRef, useEffect, createContext } from 'react';
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import { useFonts } from 'expo-font';

export const UserContext = createContext({});

const UserContextProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState('');
    const [scanType, setScanType] = useState('');
    const [visible, setVisible] = useState(false);
    const [currentUserActive, setCurrentUserActive] = useState('');


    const [fontsLoaded, fontError] = useFonts({
        'Urbanist-Bold': require('../../assets/fonts/Urbanist-ExtraBold.ttf'),
        'Urbanist-ExtraBold': require('../../assets/fonts/Urbanist-ExtraBold.ttf'),
        'Urbanist-Medium': require('../../assets/fonts/Urbanist-Medium.ttf'),
        'Urbanist-Regular': require('../../assets/fonts/Urbanist-Regular.ttf'),
        'Urbanist-SemiBold': require('../../assets/fonts/Urbanist-SemiBold.ttf'),
    });


    useEffect(() => {

        const cRef = firestore().collection("allUsers").doc(auth()?.currentUser?.uid);

        const subscribe = cRef.onSnapshot(snapshot => {
            console.log("snapshotnew: ", snapshot.data());


            setCurrentUser(snapshot.data());

        });

        const subscribeDelete = cRef.onSnapshot(snapshot => {

        });

        return () => {
            subscribe();
            subscribeDelete();
        };
    }, [currentUserActive]);



    const contextValue = {
        currentUser,
        visible,
        setVisible,
        setCurrentUserActive,
        fontsLoaded,
        scanType,
        setScanType

    };

    return (
        <UserContext.Provider value={contextValue}>
            {children}
        </UserContext.Provider>
    );
};

export default UserContextProvider;

export const useUserContext = () => {
    const {
        currentUser,
        visible,
        setVisible,
        setCurrentUserActive,
        fontsLoaded,
        scanType,
        setScanType
    } = React.useContext(UserContext);

    return {
        currentUser,
        visible,
        setVisible,
        setCurrentUserActive,
        fontsLoaded,
        scanType,
        setScanType
    };
};