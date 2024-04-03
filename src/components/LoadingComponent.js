import { View, Text } from 'react-native'
import React, { useContext } from 'react'
import Spinner from 'react-native-loading-spinner-overlay';
import { UserContext, useUserContext } from '../contexts/UserContext';

const LoadingComponent = () => {
    const { visible } = useUserContext();
    return (
        <Spinner
            visible={visible}
            textContent={'Loading...'}
            textStyle={{ color: '#039C34' }}
            overlayColor='#fff'
            indicatorStyle={{ borderColor: '#039C34' }}
        />
    )
}

export default LoadingComponent