// FileToBase64Converter.js

import React, { useState } from 'react';
import { View, Button, Alert } from 'react-native';
import RNFS from 'react-native-fs';
import Clipboard from '@react-native-clipboard/clipboard';

const FileToBase64Converter = () => {
    const [base64Data, setBase64Data] = useState('');

    const readFileAndConvertToBase64 = async () => {
        try {
            const filePath = "file:///data/user/0/com.abrarsardar.IngredientScanner/cache/Camera/2a21d47d-2669-4ef1-89e1-b2413240b0ed.jpg"; // Provide the path to your file
            const fileExists = await RNFS.exists(filePath);

            if (!fileExists) {
                Alert.alert('Error', 'File not found.');
                return;
            }

            const base64String = await RNFS.readFile(filePath, 'base64');
            console.log(base64String, '---------------yesitis');
            setBase64Data(base64String);
        } catch (error) {
            console.error('Error:', error);
            Alert.alert('Error', 'Failed to read file and convert to base64.');
        }
    };

    const copyBase64ToClipboard = () => {
        console.log(base64Data, '---------------yesitis12345');
        Clipboard.setString(base64Data);

        Alert.alert('Success', 'Base64 string copied to clipboard.');
    };

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Button title="Convert File to Base64" onPress={readFileAndConvertToBase64} />
            {base64Data ? (
                <Button title="Copy Base64 to Clipboard" onPress={copyBase64ToClipboard} />
            ) : null}
        </View>
    );
};

export default FileToBase64Converter;
