import { View, Text, StyleSheet } from 'react-native'
import React, { useContext, useState } from 'react'
import { fonts, validations } from '../../../../assets';
import { getStatusBarHeight } from '../../../public/helper/GetStatusBarHeight';
import countryData from '../../../public/helper/country.json'
import { UserContext, useUserContext } from '../../../contexts/UserContext';
import { Formik } from 'formik';
import { useNavigation } from '@react-navigation/native';
import { uploadOnFirestore } from '../../../public/helper/firebaseHelper';
import CreateProfileCustomInput from '../../../components/reusable_components/CreateProfileCustomInput';
import CustomBackButton from '../../../components/reusable_components/CustomBackButton';
import CustomDropdown from '../../../components/reusable_components/CustomDropdown';
import CustomContinueBtn from '../../../components/reusable_components/CustomContinueBtn';


const PersonalDataScreen = () => {
    const textinput_arr = [{ "placeholder": 'Name', "key": 'name', }, { "placeholder": 'Age', "key": 'age', "keyboardType": 'number-pad' },];
    const { currentUser } = useUserContext();
    const [profileDetails, setProfileDetails] = useState({
        "name": currentUser.displayName,
        "age": currentUser.age,
        "country": currentUser.country,
    });
    const type = 'update'
    const navigation = useNavigation();

    const addFormikValues = (values) => {
        console.log(values, '---------');

        setProfileDetails({
            ...profileDetails,
            name: values.name,
            age: values.age,
            country: values.country
        })

        uploadOnFirestore({
            "displayName": values.name,
            "age": values.age,
            "country": values.country
        }, type);

        navigation.goBack();
    }

    return (
        <View style={{ flex: 1, paddingTop: 15 + getStatusBarHeight(), }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '' }}>

                <CustomBackButton />

                <Text style={{ fontFamily: fonts.urbanistBold, fontSize: 26, lineHeight: 26, color: '#1E232C', letterSpacing: -1, marginLeft: 25, }}>Personal Data</Text>

            </View>
            <Text style={{ fontFamily: fonts.urbanistMedium, fontSize: 12, lineHeight: 18, color: '#8391A1', marginLeft: 86, maxWidth: 319 }}>Change your personal details. Please note that changing country will  not change your app language.</Text>


            <Formik
                validationSchema={validations.personalDataValidationSchema}
                initialValues={profileDetails}
                onSubmit={(values, { setSubmitting }) => {
                    console.log(values)

                    addFormikValues(values)
                }}
            >
                {({ handleChange, handleBlur, handleSubmit, values, errors, isValid, touched, setFieldTouched }) => (
                    <>
                        <View style={{ paddingTop: 33, paddingLeft: 20 }}>

                            {
                                textinput_arr.map((item) => (

                                    <>
                                        <CreateProfileCustomInput placeholder={item.placeholder} value={values[item.key]} marginBottom={5} keyboardType={item.keyboardType} onChangeText={
                                            handleChange(item.key)
                                        } />

                                        {errors[item.key] &&
                                            <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginBottom: 20 }}>{errors[item.key]}</Text>
                                        }
                                    </>
                                ))
                            }

                            <CustomDropdown countryData={countryData} placeholder={'Country'} marginBottom={5} value={values.country} onChange={handleChange('country')} />

                            {errors.country &&
                                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginBottom: 20 }}>{errors.country}</Text>
                            }
                        </View>

                        <CustomContinueBtn title={'Save'} backColor={'#000'} disabled={!isValid} onPress={() => handleSubmit()} />
                    </>
                )}
            </Formik>
        </View>
    )
}


export default PersonalDataScreen;