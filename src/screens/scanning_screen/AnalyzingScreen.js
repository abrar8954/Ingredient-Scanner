import { View, Text, Image } from 'react-native'
import React from 'react'
import { fonts, images } from '../../../assets';

const AnalyzingScreen = () => {
    const text_arr = ['Uploading photo..', 'Analyzing...', 'Creating report...',];

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Image source={images.ingredientsScanner177} />
            <Text style={{ fontFamily: fonts.urbanistBold, fontSize: 30, lineHeight: 30, color: '#1E232C', marginBottom: 55, letterSpacing: -1, textAlign: 'center', maxWidth: 254 }}>We are analyzing your photo, please wait</Text>

            {
                text_arr.map((item) => (

                    <Text style={{ fontFamily: fonts.urbanistMedium, fontSize: 22, lineHeight: 37.62, color: '#1E232C', letterSpacing: -1, marginBottom: 7 }}>{item}</Text>

                ))
            }
        </View>
    )
}

export default AnalyzingScreen;