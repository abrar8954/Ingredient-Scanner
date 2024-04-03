import { View, Text, StatusBar, StyleSheet, TouchableOpacity, Image, ImageBackground } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { Camera, CameraType } from 'expo-camera';
import { fonts, images } from '../../../assets';
import { Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { sendImgToOpenai } from '../../api/openai';
import AnalyzingScreen from './AnalyzingScreen';
import { useUserContext } from '../../contexts/UserContext';

// Get the width and height of the screen
const screenWidth = Dimensions.get('window').width - 22;
const screenHeight = Dimensions.get('window').height - Dimensions.get('window').height / 2.5;

const ScanningScreen = () => {
  const [type, setType] = useState(CameraType.back);
  const [photoUrl, setPhotoUrl] = useState('');
  const [permission, requestPermission] = Camera.useCameraPermissions();
  const [startCamera, setStartCamera] = React.useState(false)
  const [extractedText, setExtractedText] = React.useState([]);
  const [analyzing, setAnalyzing] = React.useState(false);
  let camera = useRef();
  const { scanType } = useUserContext();
  const dummyText = `The image you've provided shows the packaging of a snack product made by Frito-Lay. The ingredients listed on the package are:

  1. Potatoes: A starchy vegetable that forms the base ingredient of the chips, creating their texture and bulk.
  2. Vegetable Oil (Sunflower, Corn and/or Canola Oil): Used for frying the potato slices, they contribute to the crisp texture and flavor of the chip.
  3. Salt: Added to enhance the flavor of the chips.
  
  These are the only ingredients listed, indicating that the product aims to offer a simple and straightforward potato chip with minimal additives. The packaging also mentions that the product is gluten-free and contains no artificial flavors or preservatives.`

  const navigateToAnalyzingScreen = async () => {
    setAnalyzing(true);
    sendImage();
    // navigation.navigate('AnalyzingScreen')
  }


  const cameraViewStateChange = async () => {
    setStartCamera(!startCamera)
  }
  const takePhoto_arr = [{ "title": 'Retake photo', "backColor": '#fff', "textColor": '#000', "onPress": cameraViewStateChange }, { "title": 'Analyze it', "backColor": '#0AB806', "textColor": '#fff', "onPress": navigateToAnalyzingScreen }];
  const navigation = useNavigation();

  const __startCamera = async () => {
    const { status } = await Camera.requestPermissionsAsync()
    if (status === 'granted') {
      // start the camera
      setStartCamera(true)
    } else {
      Alert.alert('Access denied')
    }
  }

  useEffect(() => {
    __startCamera();
  }, [])


  const __takePicture = async () => {
    if (!camera) return
    const photo = await camera.takePictureAsync();
    console.log(photo, '----------------photo');
    setPhotoUrl(photo.uri);

  }

  useEffect(() => {
    if (photoUrl) {

      cameraViewStateChange()
    }
  }, [photoUrl])

  const sendImage = async () => {
    if (photoUrl) {
      try {
        const response = await sendImgToOpenai(photoUrl, scanType);
        console.log(response, 'response of openai');

        if (response) {

          extractRequiredText(response)
        }
      } catch (error) {
        console.error('Error sending image to OpenAI:', error);
      }
    }
  };

  const extractRequiredText = (text) => {
    // Split the dummyText into lines
    const lines = text.split('\n');

    // Regular expression to match the title and description
    const regex = /(\d+)\.\s*(.*?):\s*(.*)/;

    // Array to store the extracted objects
    let extractedItems = [];

    // Iterate over each line
    lines.forEach(line => {
      // Match the line with the regex
      const match = line.match(regex);

      // If there's a match
      if (match && match.length === 4) {
        const title = match[2].trim();
        const description = match[3].trim();
        const value = match[1].trim();

        // Push the extracted data into the array
        extractedItems.push({ title, description: [{ label: description, value }] });
      }
    });

    // Log the extracted items
    console.log(extractedItems);

    setExtractedText(extractedItems);

  }

  useEffect(() => {
    if (extractedText.length > 0) {
      setAnalyzing(false);
      navigation.navigate('ScanResult', { data: extractedText })
    }
  }, [extractedText])


  if (analyzing) {
    return (
      <AnalyzingScreen />
    )
  }


  return (
    <View style={{ flex: 1 }}>

      {startCamera ? (
        <Camera
          style={{ flex: 1, paddingTop: 65, alignItems: 'center' }}
          ref={(r) => {
            camera = r
          }}
        >

          <View style={{ backgroundColor: 'transparent', paddingHorizontal: 22 }}>
            <Text style={{ fontFamily: fonts.urbanistSemiBold, fontSize: 18, lineHeight: 19.98, color: '#FFFFFF', marginBottom: 25, letterSpacing: -1, textAlign: 'center' }}>Take a photo of the ingredients label. Please make sure that your photo focused and well lighted.</Text>

          </View>
          <View style={{ width: screenWidth, height: screenHeight, borderWidth: 1, borderRadius: 10, borderColor: '#fff', marginBottom: 20, }}>
          </View>
          <TouchableOpacity onPress={() => {
            __takePicture()
          }}>

            <Image source={images.capture} style={{ alignSelf: 'center' }} />
          </TouchableOpacity>


        </Camera>
        // <></>
      ) : (

        <ImageBackground
          source={{ uri: photoUrl }}
          style={{
            flex: 1,
            justifyContent: 'flex-end'
          }}
        >

          <View style={{ height: '35%', backgroundColor: '#000', opacity: 0.6, borderTopLeftRadius: 10, borderTopRightRadius: 10, overflow: 'hidden' }}>
            <View style={{
              backgroundColor: 'black',
              opacity: 0.7,
              height: '100%',
              width: '100%',
              position: 'absolute',

            }} />
            <View style={{ paddingHorizontal: 8, paddingTop: 46, }}>

              <Text style={{ fontFamily: fonts.urbanistSemiBold, fontSize: 24, lineHeight: 26.64, color: '#FFFFFF', marginBottom: 47, letterSpacing: -1, textAlign: 'center', }}>Do you like the photo?</Text>

              <View style={{ flexDirection: 'row', justifyContent: 'space-evenly' }}>

                {
                  takePhoto_arr.map((item) => (

                    <TouchableOpacity style={{ height: 60, backgroundColor: item.backColor, paddingHorizontal: 39, paddingVertical: 20, borderRadius: 40, }} onPress={() => item.onPress()}>
                      <Text style={{ fontFamily: fonts.urbanistSemiBold, fontSize: 15, lineHeight: 18, color: item.textColor, textAlign: 'center', }}>{item.title}</Text>

                    </TouchableOpacity>
                  ))
                }
              </View>
            </View>
          </View>
        </ImageBackground>
      )}

      <StatusBar style="auto" />
    </View>
  )
}


export default ScanningScreen;