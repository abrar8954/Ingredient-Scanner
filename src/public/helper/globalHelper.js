import { GoogleSignin } from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';
import { uploadOnFirestore } from './firebaseHelper';

const authUser = auth().currentUser;

export const onClose = (setModalVisible, modalVisible) => {

    setModalVisible(!modalVisible)

}

GoogleSignin.configure({
    webClientId: "99065748793-vqfikf2pngsfimnmmt9j01945ko50pi8.apps.googleusercontent.com",
});


export const onGoogleButtonPress = async (actionType, setVisible) => {

    console.log('Google SignIn');
    // Check if your device supports Google Play
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    // Get the users ID token
    const { idToken } = await GoogleSignin.signIn();

    console.log(idToken, 'idtoken--->');

    // Create a Google credential with the token
    const googleCredential = auth.GoogleAuthProvider.credential(idToken);

    // Sign-in the user with the credential
    const user_signin = auth().signInWithCredential(googleCredential);

    user_signin.then((userGoogle) => {
        console.log('UserGoogle: ', userGoogle);

        if (actionType === 'signIn') {

            // setVisible(true);
            // uploadOnFirestore({
            //     "displayName": userGoogle.user.displayName,
            //     "email": userGoogle.user.email,
            //     "photoURL": userGoogle.user.photoURL,
            //     "uid": userGoogle.user.uid
            // }, uploadType);

            // authUser.updateProfile({ photoURL: user.photoURL, displayName: user.displayName, });

        } else {

            auth().currentUser.delete();
        }

    }).catch((error) => {

        console.log('ErrorGoogle: ', error);
    })

}