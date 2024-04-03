import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import ReactNativeModal from 'react-native-modal';
import CustomContinueBtn from './CustomContinueBtn';
import { onClose } from '../../public/helper/globalHelper';
import { fonts } from '../../../assets';

const CustomModal = ({ modalVisible, setModalVisible, title, description, isButton, onPress, height }) => {
    return (
        <ReactNativeModal isVisible={modalVisible} swipeDirection={'down'} onSwipeComplete={() => onClose(setModalVisible, modalVisible)} onBackdropPress={() => onClose(setModalVisible, modalVisible)} style={{ justifyContent: 'flex-end', margin: 0, }} >
            {/* <View style={{ flex: 1, alignItems: 'center', justifyContent: 'flex-end', }} onPress={() => { setModalVisible(!modalVisible); }}> */}

            <View style={{ height: height, backgroundColor: '#fff', borderTopLeftRadius: 10, borderTopRightRadius: 10, paddingTop: 60, paddingHorizontal: 20 }}>

                <Text style={{ fontFamily: fonts.urbanistBold, fontSize: 26, lineHeight: 26, color: '#1E232C', marginBottom: 17, letterSpacing: -1, textAlign: 'center' }}>{title}</Text>
                <Text style={{ fontFamily: fonts.urbanistMedium, fontSize: 16, lineHeight: 24, color: '#8391A1', marginBottom: 60, textAlign: 'center' }}>{description}</Text>


                {
                    isButton ?
                        <CustomContinueBtn title={'Delete Account'} backColor={'#900808'} onPress={() => onPress()} />
                        :
                        <></>
                }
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

            {/* </View> */}
        </ReactNativeModal>
    )
}

export default CustomModal;
