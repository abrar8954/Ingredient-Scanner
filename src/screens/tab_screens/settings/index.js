import { View, Text, Image, TouchableOpacity, } from 'react-native'
import React, { useContext, useState } from 'react'
import { getStatusBarHeight } from '../../../public/helper/GetStatusBarHeight';
import { fonts, images } from '../../../../assets';
import { Icon } from '@rneui/themed';
import { useNavigation } from '@react-navigation/native';
import { onGoogleButtonPress } from '../../../public/helper/globalHelper';
import { UserContext, useUserContext } from '../../../contexts/UserContext';
import auth from '@react-native-firebase/auth';
import { deleteCurrentUserDataFirestore } from '../../../public/helper/firebaseHelper';
import CustomModal from '../../../components/reusable_components/CustomModal';
import CustomBackButton from '../../../components/reusable_components/CustomBackButton';

const Settings = () => {
    const [modalVisible, setModalVisible] = useState(false);
    const navigation = useNavigation();
    const { currentUser } = useUserContext();
    const navigateToPersonalDataScreen = () => {
        navigation.navigate('PersonalDataScreen');
    }

    const navigateToChangeLanguageScreen = () => {
        navigation.navigate('ChangeLanguageScreen');
    }

    const openDeleteAccountModal = () => {
        setModalVisible(!modalVisible)
    }

    const signOut = () => {
        auth().signOut();
    }

    const deleteAccount = () => {
        onGoogleButtonPress('deleteAccount');
        deleteCurrentUserDataFirestore();
    }

    const setting_arr = [{ "icon1": images.identification, "icon2": "right", "title": "Personal Data", "onPress": navigateToPersonalDataScreen }, { "icon1": images.language, "icon2": "right", "title": "Language", "onPress": navigateToChangeLanguageScreen },
    { "icon1": images.faceFrown, "icon2": "", "title": "Delete Account", "onPress": openDeleteAccountModal }, { "icon1": images.powerOff, "icon2": "", "title": "Logout Out", "onPress": signOut }]


    return (
        <View style={{ flex: 1, paddingTop: 15 + getStatusBarHeight(), }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '' }}>

                <CustomBackButton />
                <Text style={{ fontFamily: fonts.urbanistBold, fontSize: 26, lineHeight: 26, color: '#1E232C', letterSpacing: -1, marginLeft: 25 }}>Settings</Text>
            </View>

            <View style={{ alignSelf: 'center', alignItems: 'center', marginTop: 39, marginBottom: 75 }}>

                {
                    currentUser?.photoURL ?
                        <Image source={{ uri: currentUser?.photoURL }} style={{ width: 120, height: 120, width: 120, height: 120, borderRadius: 120 / 2, marginBottom: 20 }} />
                        :
                        <Image source={images.userNotUploadedImg} style={{ marginBottom: 20 }} />
                }
                <Text style={{ fontFamily: fonts.urbanistBold, fontSize: 26, lineHeight: 26, color: '#1E232C', letterSpacing: -1, marginBottom: 10 }}>{currentUser?.displayName}</Text>
                <Text style={{ fontFamily: fonts.urbanistMedium, fontSize: 18, lineHeight: 18, color: '#626466', letterSpacing: -1, }}>{currentUser?.age} Years, {currentUser?.language}</Text>
            </View>


            {
                setting_arr.map((item) => (


                    <TouchableOpacity style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 41, alignItems: 'center', marginBottom: 31 }} onPress={() => { item.onPress() }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Image source={item.icon1} style={{ width: 20, height: 20 }} />
                            <Text style={{ fontFamily: fonts.urbanistMedium, fontSize: 18, lineHeight: 18, color: '#000', letterSpacing: -1, marginLeft: 9 }}>{item.title}</Text>
                        </View>

                        <Icon
                            name={item.icon2}
                            type={'antdesign'}
                            color={'#000'}
                            size={20}
                        />


                    </TouchableOpacity>
                ))
            }

            <CustomModal modalVisible={modalVisible} setModalVisible={setModalVisible} title={'Delete account?'} description={'We are sorry to see you leaving. Once you delete your account, all your personal data, scan history will be deleted automatically from our servers.'} isButton={true} height={'60%'} onPress={() => deleteAccount()} />

        </View>
    )
}

export default Settings;