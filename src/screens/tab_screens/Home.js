import { View, Text, Image, ImageBackground, FlatList, ScrollView, TouchableOpacity, StyleSheet } from 'react-native'
import React, { useContext, useState } from 'react'
import { fonts, images } from '../../../assets';
import { getStatusBarHeight } from '../../public/helper/GetStatusBarHeight';
import Modal from 'react-native-modal';
import { onClose } from '../../public/helper/globalHelper';
import { useNavigation } from '@react-navigation/native';
import auth from '@react-native-firebase/auth';
import CText from '../../components/reusable_components/CText';
import { useTranslation } from '../../contexts/LocalizationContext';
import { UserContext, useUserContext } from '../../contexts/UserContext';

const Home = () => {
    const [modalVisible, setModalVisible] = useState(false);
    const scanHistory_arr = [{ "brand": 'abc', "date": "222 jan 23", "img": "" }, { "brand": 'abc', "date": "222 jan 23", "img": "" }, { "brand": 'abc', "date": "222 jan 23", "img": "" }, { "brand": 'abc', "date": "222 jan 23", "img": "" }];
    const navigation = useNavigation();
    const { setLanguage } = useTranslation();
    const { setScanType } = useUserContext();

    const renderHistoryList = ({ item }) => {

        return (
            <View style={{ backgroundColor: '', marginRight: 20, }}>

                <View style={{ width: 120, height: 140, borderWidth: 1, borderRadius: 8, marginBottom: 11 }}>

                </View>

                <Text style={{ fontFamily: fonts.urbanistBold, fontSize: 14, lineHeight: 14, color: '#1E232C', marginBottom: 8, letterSpacing: -1, marginLeft: 5 }}>{item.brand}</Text>
                <Text style={{ fontFamily: fonts.urbanistSemiBold, fontSize: 12, lineHeight: 12, color: '#1E232C', letterSpacing: -1, marginLeft: 5 }}>{item.date}</Text>
            </View>
        );

    };


    return (
        <ScrollView style={{ flex: 1, paddingTop: getStatusBarHeight() + 31, paddingHorizontal: 21, backgroundColor: '#fff' }} showsVerticalScrollIndicator={false}>
            {/* <CText
                semibold
                style={{ fontSize: 22, lineHeight: 28.6, color: '#454C58', marginBottom: 15, letterSpacing: -1 }}
                color="white"
                size={18}
                languageKey={'test/test1'}
            >
                Welcome, {auth().currentUser.displayName} !
            </CText> */}
            <Text style={{ fontFamily: fonts.urbanistSemiBold, fontSize: 22, lineHeight: 28.6, color: '#454C58', marginBottom: 15, letterSpacing: -1 }}>Welcome, {auth().currentUser.displayName} !</Text>
            <Text style={{ fontFamily: fonts.urbanistBold, fontSize: 30, lineHeight: 30, color: '#1E232C', marginBottom: 41, letterSpacing: -1 }}>What product would you like to scan?</Text>



            <TouchableOpacity onPress={() => {

                // setLanguage('en')
                setModalVisible(!modalVisible)

            }}>

                <Image source={images.taptoscanBackV2} resizeMode='contain' style={{
                    alignSelf: 'center', width: '100%', height: 200, borderRadius: 10, overflow: 'hidden', marginBottom: 50,

                }} />

            </TouchableOpacity>


            <Text style={{ fontFamily: fonts.urbanistBold, fontSize: 30, lineHeight: 30, color: '#1E232C', marginBottom: 19, letterSpacing: -1 }}>Your scan history</Text>

            <FlatList
                data={scanHistory_arr}
                renderItem={renderHistoryList}
                keyExtractor={index => index}
                horizontal
                showsHorizontalScrollIndicator={false}
            />

            <View style={{ height: 91, backgroundColor: '' }} />

            <Modal isVisible={modalVisible} swipeDirection={'down'} onSwipeComplete={() => onClose(setModalVisible, modalVisible)} onBackdropPress={() => onClose(setModalVisible, modalVisible)} style={{ justifyContent: 'flex-end', margin: 0 }}>

                <View style={{ width: '100%', height: '70%', backgroundColor: '#fff', borderTopLeftRadius: 10, borderTopRightRadius: 10, paddingTop: 60, paddingHorizontal: 20 }}>

                    <Text style={{ fontFamily: fonts.urbanistBold, fontSize: 26, lineHeight: 26, color: '#1E232C', marginBottom: 34, letterSpacing: -1, textAlign: 'center' }}>What would you like to scan?</Text>

                    <TouchableOpacity onPress={() => {
                        setScanType('ingredient')
                        setModalVisible(!modalVisible)
                        navigation.navigate('ScanningScreen')
                    }}>

                        <ImageBackground source={images.productgradientsBack} style={{
                            alignSelf: 'center', width: '100%', height: 150, borderRadius: 10, overflow: 'hidden', justifyContent: 'center',
                            alignItems: 'center', marginBottom: 22,
                        }} >
                            <View style={{
                                backgroundColor: 'black',
                                opacity: 0.7,
                                height: 200,
                                width: '100%',
                                position: 'absolute',

                            }} />
                            <View style={{
                                paddingLeft: 17
                            }}>
                                <Text style={{ fontFamily: fonts.urbanistBold, fontSize: 26, lineHeight: 26, color: '#fff', letterSpacing: -1, textAlign: 'center' }}>Product Ingredients</Text>
                            </View>
                        </ImageBackground>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => {
                        setScanType('nutritional fact')
                        setModalVisible(!modalVisible)
                        navigation.navigate('ScanningScreen')
                    }}>

                        <ImageBackground source={images.nutritionalfactsBack} style={{
                            alignSelf: 'center', width: '100%', height: 150, borderRadius: 10, overflow: 'hidden', justifyContent: 'center',
                            alignItems: 'center', marginBottom: 10,
                        }} >
                            <View style={{
                                backgroundColor: 'black',
                                opacity: 0.7,
                                height: 200,
                                width: '100%',
                                position: 'absolute',

                            }} />
                            <View style={{
                                paddingLeft: 17
                            }}>
                                <Text style={{ fontFamily: fonts.urbanistBold, fontSize: 26, lineHeight: 26, color: '#fff', letterSpacing: -1, textAlign: 'center' }}>Nutritional Facts</Text>
                            </View>
                        </ImageBackground>
                    </TouchableOpacity>

                    <TouchableOpacity style={{
                        position: 'absolute',
                        top: 20,
                        left: 0,
                        right: 0,
                        alignItems: 'center',
                    }}>
                        <View style={{
                            width: 47,
                            height: 6,
                            backgroundColor: '#D2CDCD',
                            borderRadius: 3,
                        }}></View>
                    </TouchableOpacity>
                </View>

            </Modal>
        </ScrollView>
    )
}


export default Home;