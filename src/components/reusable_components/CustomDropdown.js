import { View, Text, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { Dropdown } from 'react-native-element-dropdown';
import { fonts } from '../../../assets';

const CustomDropdown = ({ countryData, placeholder, marginBottom, onChange, value }) => {
    // const [value, setValue] = useState(null);
    const [isFocus, setIsFocus] = useState(false);

    const selectedIndex = countryData.findIndex(country => country.name === value);
    // console.log(countryData, ' countryData', value, ' value', selectedIndex +1, ' selectedIndex');

    return (
        <Dropdown
            style={[{ width: '95%', height: 60, borderColor: '#E8ECF4', borderWidth: 1, borderRadius: 8, marginBottom: marginBottom, paddingHorizontal: 20 }, isFocus && { borderColor: 'blue' }]}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            data={countryData.map((i, index) => ({
                value: index + 1,
                label: i.name
            }))}
            search
            maxHeight={300}
            labelField="label"
            valueField="value"
            placeholder={!isFocus ? placeholder : '...'}
            searchPlaceholder="Search..."
            value={selectedIndex + 1}
            onFocus={() => setIsFocus(true)}
            onBlur={() => setIsFocus(false)}
            onChange={item => {
                // setValue(item.value);
                onChange(item.label);
                setIsFocus(false);
            }}
        // onChange={item => {
        //     setValue(item.value);
        //     setIsFocus(false);
        // }}
        />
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
        fontSize: 15,
        lineHeight: 18.75,
        fontFamily: fonts.urbanistMedium,
        color: '#8391A1'
    },
    selectedTextStyle: {
        fontSize: 16,
    },
    inputSearchStyle: {
        height: 40,
        fontSize: 16,
    },
});


export default CustomDropdown;