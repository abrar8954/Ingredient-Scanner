import { View, Text, Image } from 'react-native'
import React from 'react'
import { fonts, images } from '../../../assets';
import CustomContinueBtn from '../../components/reusable_components/CustomContinueBtn';

const AnalyzingProblemScreen = () => {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Image source={images.ingredientsScanner177} />
            <Text style={{ fontFamily: fonts.urbanistBold, fontSize: 30, lineHeight: 30, color: '#1E232C', marginBottom: 20, letterSpacing: -1, textAlign: 'center', maxWidth: 254 }}>There are some problems</Text>

            <Text style={{ fontFamily: fonts.urbanistMedium, fontSize: 16, lineHeight: 23.84, color: '#1E232C', letterSpacing: -1, marginBottom: 31, textAlign: 'center', width: 287 }}>We can not read your photo, it seems blurry. Please take another photo. Make sure your photo is clear and focused on the ingredients of the product.</Text>

            <CustomContinueBtn title={'Take another photo'} backColor={'#0AB806'} />
        </View>
    )
}

export default AnalyzingProblemScreen;