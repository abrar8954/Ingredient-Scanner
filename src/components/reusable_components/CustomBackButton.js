import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { Icon } from '@rneui/themed';
import { useNavigation } from '@react-navigation/native';

const CustomBackButton = () => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity style={{ width: 41, height: 41, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, marginLeft: 20 }} onPress={() => { navigation.goBack() }}>
      <Icon
        name={'chevron-back'}
        type={'ionicon'}
        color='#000'
        size={28}

      />
    </TouchableOpacity>
  )
}

export default CustomBackButton;