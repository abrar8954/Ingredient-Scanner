import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import { Icon } from '@rneui/themed';
import { fonts } from '../../../assets';

const CustomContinueBtn = ({ title, backColor, icon, onPress, disabled }) => {
    const navigation = useNavigation();

    return (
        <TouchableOpacity style={{ width: '91%', backgroundColor: backColor, height: 60, borderRadius: 40, justifyContent: 'center', alignItems: 'center', alignSelf: 'center', marginTop: 29, flexDirection: 'row' }} disabled={disabled} onPress={() => onPress()} >
            {
                icon ?
                    <Icon
                        name={'heart-outline'}
                        type={'ionicon'}
                        color='#FFFFFF'
                        size={28}

                    />
                    :
                    null
            }

            <Text style={{ fontFamily: fonts.urbanistSemiBold, fontSize: 15, lineHeight: 18, color: '#fff', textAlign: 'center', marginLeft: icon ? 5 : 0 }}>{title}</Text>


        </TouchableOpacity>
    )
}

export default CustomContinueBtn;