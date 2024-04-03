import { View, Text,  } from 'react-native'
import React, { useState } from 'react'
import { fonts, validations } from '../../../../assets';
import { getStatusBarHeight } from '../../../public/helper/GetStatusBarHeight';
import languageData from '../../../public/helper/language.json'
import { Formik } from 'formik';
import { useNavigation } from '@react-navigation/native';
import CustomBackButton from '../../../components/reusable_components/CustomBackButton';
import CustomDropdown from '../../../components/reusable_components/CustomDropdown';
import CustomContinueBtn from '../../../components/reusable_components/CustomContinueBtn';

const ChangeLanguageScreen = () => {
    const navigation = useNavigation();
    const dropdown_arr = [{ "placeholder": 'Select Language', "data": languageData, "key": 'lang', "textTitle": 'This will change the language of the app.' }, { "placeholder": 'Report Result Language', "data": languageData, "key": 'reportResultLang', "textTitle": 'Scan results will be displayed using the language you select.' }];
    const [languages, setLanguages] = useState({
        "lang": 'English',
        "reportResultLang": 'English',
    });

    const addFormikValues = (values) => {
        console.log(values, '---------');

        setLanguages({
            ...languages,
            lang: values.lang,
            reportResultLang: values.reportResultLang,
        })

        navigation.goBack();
    }

    return (
        <View style={{ flex: 1, paddingTop: 15 + getStatusBarHeight(), }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '' }}>

                <CustomBackButton />

                <Text style={{ fontFamily: fonts.urbanistBold, fontSize: 26, lineHeight: 26, color: '#1E232C', letterSpacing: -1, marginLeft: 25, }}>Change Language</Text>

            </View>
            <Text style={{ fontFamily: fonts.urbanistMedium, fontSize: 12, lineHeight: 18, color: '#8391A1', marginLeft: 86, maxWidth: 319 }}>Scan results will be displayed using the language you select.</Text>

            <Formik
                validationSchema={validations.languageValidationSchema}
                initialValues={languages}
                onSubmit={(values, { setSubmitting }) => {
                    console.log(values)

                    addFormikValues(values)
                }}
            >
                {({ handleChange, handleBlur, handleSubmit, values, errors, isValid, touched, setFieldTouched }) => (
                    <>
                        <View style={{ paddingTop: 40, paddingLeft: 20 }}>

                            {
                                dropdown_arr.map((item) => (
                                    <>
                                        <CustomDropdown countryData={item.data} placeholder={item.placeholder} marginBottom={5} value={values[item.key]} onChange={handleChange(item.key)} />

                                        {errors[item.key] &&
                                            <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginBottom: 7 }}>{errors[item.key]}</Text>
                                        }

                                        <Text style={{ fontFamily: fonts.urbanistMedium, fontSize: 12, lineHeight: 18, color: '#8391A1', maxWidth: 323, marginBottom: 35 }}>{item.textTitle}</Text>
                                    </>
                                ))
                            }
                        </View>

                        <CustomContinueBtn title={'Save'} backColor={'#000'} disabled={!isValid} onPress={() => handleSubmit()} />

                    </>
                )}
            </Formik>
        </View>
    )
}


export default ChangeLanguageScreen;