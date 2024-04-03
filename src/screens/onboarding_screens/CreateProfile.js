import { View, Text, } from 'react-native'
import React, { useEffect, useState } from 'react'
import { getStatusBarHeight } from '../../public/helper/GetStatusBarHeight'
import { fonts, validations } from '../../../assets'
import { useNavigation } from '@react-navigation/native';
import countryData from '../../public/helper/country.json'
import languageData from '../../public/helper/language.json'
import auth from '@react-native-firebase/auth';
import { Formik } from 'formik'
import { ScrollView } from 'react-native-gesture-handler'
import { uploadOnFirestore } from '../../public/helper/firebaseHelper'
import MainScreen from '../MainScreen'
import firestore from '@react-native-firebase/firestore';
import CreateProfileCustomInput from '../../components/reusable_components/CreateProfileCustomInput'
import CustomBackButton from '../../components/reusable_components/CustomBackButton'
import CustomContinueBtn from '../../components/reusable_components/CustomContinueBtn'
import CustomDropdown from '../../components/reusable_components/CustomDropdown'

const CreateProfile = () => {
    const [currentUserLang, setCurrentUserLang] = useState('');
    const name = auth().currentUser.displayName;
    const [profileDetails, setProfileDetails] = useState({
        "name": name,
        "age": '',
        "country": '',
        "language": ''
    });
    const type = 'set'
    const textinput_arr = [{ "placeholder": 'Name', "key": 'name', }, { "placeholder": 'Age', "key": 'age', "keyboardType": 'number-pad' },];
    const dropdown_arr = [{ "placeholder": 'Country', "data": countryData, "key": 'country' }, { "placeholder": 'Language of Results', "data": languageData, "key": 'language' }];
    const navigation = useNavigation();

    const handleInputChange = (key, text) => {
        setProfileDetails((prevDetails) => ({
            ...prevDetails,
            [key]: text,
        }));
    };

    const addFormikValues = (values) => {
        console.log(values, '---------');

        setProfileDetails({
            ...profileDetails,
            name: values.name,
            age: values.age,
            language: values.language,
            country: values.country

        })

        uploadOnFirestore({
            "displayName": values.name,
            "email": auth().currentUser.email,
            "photoURL": auth().currentUser.photoURL,
            "uid": auth().currentUser.uid,
            "age": values.age,
            "language": values.language,
            "country": values.country
        }, type);

        navigation.navigate('MainScreen')
    }


    useEffect(() => {

        const cRef = firestore().collection("allUsers").doc(auth()?.currentUser?.uid);

        const subscribe = cRef.onSnapshot(snapshot => {
            console.log("snapshotnew: ", snapshot.data());


            setCurrentUserLang(snapshot.data()?.language);
        });

        const subscribeDelete = cRef.onSnapshot(snapshot => {

        });

        return () => {
            subscribe();
            subscribeDelete();
        };
    }, []);


    if (!currentUserLang) {

        return (
            <ScrollView style={{ flex: 1, paddingTop: 15 + getStatusBarHeight(), }} showsVerticalScrollIndicator={false}>
                <CustomBackButton />
                <View style={{ paddingLeft: 20, marginTop: 30 }}>

                    <Text style={{ fontFamily: fonts.urbanistBold, fontSize: 30, lineHeight: 39, color: '#1E232C', marginBottom: 10, letterSpacing: -1 }}>Create your profile</Text>
                    <Text style={{ fontFamily: fonts.urbanistMedium, fontSize: 16, lineHeight: 24, color: '#8391A1', marginBottom: 33, }}>Based on these details we will personalize your experience.</Text>

                    <Formik
                        validationSchema={validations.createProfileValidationSchema}
                        initialValues={profileDetails}
                        onSubmit={(values, { setSubmitting }) => {
                            console.log(values)

                            addFormikValues(values)
                        }}
                    >
                        {({ handleChange, handleBlur, handleSubmit, values, errors, isValid, touched, setFieldTouched }) => (
                            <>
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

                                {
                                    dropdown_arr.map((item) => (
                                        <>

                                            <CustomDropdown countryData={item.data} placeholder={item.placeholder} marginBottom={5} value={values[item.key]} onChange={handleChange(item.key)} />

                                            {errors[item.key] &&
                                                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginBottom: 20 }}>{errors[item.key]}</Text>
                                            }
                                        </>
                                    ))
                                }

                                <CustomContinueBtn title={'Done'} backColor={'#000'} disabled={!isValid} onPress={() => handleSubmit()} />
                            </>
                        )}
                    </Formik>
                    <View style={{ height: 75 }} />
                </View>


            </ScrollView>
        )

    } else {
        return (
            <MainScreen />
        )
    }

}


export default CreateProfile;