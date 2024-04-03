import { View, Text, TextInput } from 'react-native'
import React from 'react'

const CreateProfileCustomInput = ({ placeholder, value, keyboardType, onChangeText, marginBottom }) => {
    return (
        <View style={{ width: '95%', height: 60, borderColor: '#E8ECF4', borderWidth: 1, borderRadius: 8, marginBottom: marginBottom }}>
            <TextInput placeholder={placeholder} placeholderTextColor={'#8391A1'} style={{ width: '80%', height: 50, marginLeft: 10, paddingLeft: 12, fontSize: 15 }} value={value} keyboardType={keyboardType} onChangeText={(txt) => { onChangeText(txt) }}/>
        </View>
    )
}

export default CreateProfileCustomInput