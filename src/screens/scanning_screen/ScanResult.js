import { View, Text, ScrollView, StyleSheet } from 'react-native'
import React, { useContext, useState } from 'react'
import { fonts } from '../../../assets';
import { getStatusBarHeight } from '../../public/helper/GetStatusBarHeight';
import { Dropdown } from 'react-native-element-dropdown';
import CustomBackButton from '../../components/reusable_components/CustomBackButton';
import CustomContinueBtn from '../../components/reusable_components/CustomContinueBtn';
import { useRoute } from '@react-navigation/native';
import { UserContext, useUserContext } from '../../contexts/UserContext';

const ScanResult = () => {
    const [isFocus, setIsFocus] = useState(false);
    const ingredientsData = useRoute().params.data;
    const [dropdownData, setDropdownData] = useState(ingredientsData);
    const grade_arr = [{ "title": "A", "backColor": '#206A0D' }, { "title": "B", "backColor": '#37A82D' }, { "title": "C", "backColor": '#DADE06' }, { "title": "", "backColor": '#DC2929' }, { "title": "", "backColor": '#D30E1A' }];
    const ingredientDropdown_arr = [{ "title": "Palm oil", "description": [{ label: 'While not dangerous to most consumers, palm oil is a controversial ingredient due to its environmental impact, and its production is associated with deforestation and habitat destruction. Nutritionally, palm oil is high in saturated fats, which can be a concern for heart health if consumed in excessive amounts.', value: '1' }], },
    { "title": "Sugar", "description": [{ label: 'While not dangerous to most consumers, palm oil is a controversial ingredient due to its environmental impact, and its production is associated with deforestation and habitat destruction. Nutritionally, palm oil is high in saturated fats, which can be a concern for heart health if consumed in excessive amounts.', value: '2' }], },
    { "title": "E2434 (sodium glutamate)", "description": [{ label: 'While not dangerous to most consumers, palm oil is a controversial ingredient due to its environmental impact, and its production is associated with deforestation and habitat destruction. Nutritionally, palm oil is high in saturated fats, which can be a concern for heart health if consumed in excessive amounts.', value: '3' }], },
    { "title": "E2434 (sodium glutamate)", "description": [{ label: 'While not dangerous to most consumers, palm oil is a controversial ingredient due to its environmental impact, and its production is associated with deforestation and habitat destruction. Nutritionally, palm oil is high in saturated fats, which can be a concern for heart health if consumed in excessive amounts.', value: '4' }], },];
    // console.log('ingredientsData: ', ingredientsData[0]);
    const { scanType } = useUserContext();

    return (
        <ScrollView style={{ flex: 1, paddingTop: 15 + getStatusBarHeight(), backgroundColor: '#fff' }} showsVerticalScrollIndicator={false}>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '' }}>

                <CustomBackButton />
                <Text style={{ fontFamily: fonts.urbanistBold, fontSize: 26, lineHeight: 26, color: '#1E232C', letterSpacing: -1, marginLeft: 25 }}>Scan Results</Text>
            </View>

            <View style={{ height: 260, backgroundColor: '#D9D9D9', marginTop: 27 }}>

            </View>

            <View style={{ paddingLeft: 23, paddingTop: 28, marginBottom: 27 }}>

                <Text style={{ fontFamily: fonts.urbanistBold, fontSize: 26, lineHeight: 26, color: '#1E232C', marginBottom: 11, letterSpacing: -1, }}>Brand</Text>
                <Text style={{ fontFamily: fonts.urbanistRegular, fontSize: 16, lineHeight: 17.6, color: '#000', marginBottom: 30, letterSpacing: -1, }}>23 January 2023 - 3:23 PM</Text>

                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 44 }}>

                    {
                        grade_arr.map((item, index) => (

                            <View key={index} style={{ width: 40, height: 61, backgroundColor: item.backColor, justifyContent: 'center', alignItems: 'center', borderRadius: 5, marginRight: 5 }}>
                                <Text style={{ fontFamily: fonts.urbanistBold, fontSize: 28, lineHeight: 28, color: '#fff', letterSpacing: -1, }}>{item.title}</Text>
                            </View>

                        ))
                    }

                    <Text style={{ fontFamily: fonts.urbanistBold, fontSize: 26, lineHeight: 26, color: '#1E232C', letterSpacing: -1, marginLeft: 24, }}>Good</Text>
                </View>
                <Text style={{ fontFamily: fonts.urbanistBold, fontSize: 26, lineHeight: 26, color: '#1E232C', letterSpacing: -1, }}>{scanType   === 'ingredient'? 'Ingredients' : 'Nutritional Facts'}</Text>
            </View>
            {console.log(dropdownData, 'test----')}
            {
                dropdownData && dropdownData.map((item, index) => (

                    <Dropdown
                        // key={index}
                        style={[{ width: '90%', height: 60, backgroundColor: '#F3F3F3', borderRadius: 8, marginBottom: 18, paddingHorizontal: 20, alignSelf: 'center', }, isFocus && { borderColor: 'blue' }]}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        data={item.description}
                        search={false}
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder={
                            item.title
                        }
                        searchPlaceholder="Search..."
                        value={{}}
                        onFocus={() => {

                            setIsFocus(true)
                        }}
                        onChange={item => {
                            setIsFocus(false);
                        }}
                    />
                ))}
            <CustomContinueBtn title={'Save to Favorites'} backColor={'#000'} icon={true} />
            <View style={{ height: 62 }} />
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        padding: 16,
    },
    dropdown: {
        height: 50,
        borderColor: 'gray',
        borderWidth: 0.5,
        borderRadius: 8,
        paddingHorizontal: 8,
    },
    label: {
        position: 'absolute',
        backgroundColor: 'white',
        left: 22,
        top: 8,
        zIndex: 999,
        paddingHorizontal: 8,
        fontSize: 14,
    },
    placeholderStyle: {
        fontSize: 20, //22
        lineHeight: 20, //22
        fontFamily: fonts.urbanistSemiBold,
        color: '#1E232C',
        letterSpacing: -1,
    },
    selectedTextStyle: {
        fontSize: 16,
    },
    inputSearchStyle: {
        height: 40,
        fontSize: 16,
    },
});

export default ScanResult;