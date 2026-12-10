import { useState } from 'react';
import { View, Pressable, Text, StyleSheet, Image, Modal} from 'react-native';
import PhoneModual from './PhoneModal';

//Make sure to add a navigation prop and an onclose prop
const PhoneButton = (props) => {

    const [phoneOpen, setPhoneOpen] = useState(false);

    return (
        <View style={styles.container}>

            {!phoneOpen && (
                <Pressable style={styles.phoneButton} onPress={() => setPhoneOpen(true)}>
                    {/* Pink cell phone with a coffee cup on the screen */}
                    <Image source ={require("../../assets/Apps/cellPhone.png")} style={styles.image}/>
                </Pressable>
            )}

            <Modal visible={phoneOpen} transparent={true} animationType="fade" onRequestClose={() => setPhoneOpen(false)}>
                <View style={styles.phoneOverlay}>
                    <PhoneModual navigation={props.navigation} onClose={() => setPhoneOpen(false)}/>
                </View>
            </Modal>


        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 60,
        right: 25,
        zIndex: 10,
    },

    phoneButton: {
        width: 65,
        height: 65,
        borderRadius: 35,
        alignItems: 'center',
        justifyContent: 'center',
    },

    phoneOverlay: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    image: {
        width: 100,
        height: 100,
        resizeMode: 'contain'
    }
});

export default PhoneButton;