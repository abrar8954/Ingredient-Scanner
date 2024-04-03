import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';

export async function fetchCurrentUser() {

    console.log('fetchCurrentUser');

    try {
        const snapshot = await firestore().collection("allUsers").doc(auth().currentUser.uid).get();

        console.log('snapshot.data()-----: ', snapshot.data());
        const snapshotData = snapshot.data();
        return snapshotData;
    } catch (error) {
        console.error('Error fetching signed up user:', error);
        throw error;
    }
}

export const uploadOnFirestore = (object, type) => {
    const firestorePath = firestore().collection("allUsers")
        .doc(auth().currentUser.uid)

    if (type === 'set') {

        firestorePath.set(object).then(
            () => {

                console.log('Setted User Data Successful!');
            })

    } else {
        firestorePath.update(object).then(
            () => {

                console.log('Updated User Data Successful!');
            })
    }
}

export const deleteCurrentUserDataFirestore = () => {
    firestore().collection("allUsers")
        .doc(auth().currentUser.uid).delete();

}
