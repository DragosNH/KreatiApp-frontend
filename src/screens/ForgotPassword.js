import React from "react";
import { View, TextInput, Text, StyleSheet, TouchableOpacity } from "react-native";
import Header from "../../components/Header";

const ForgotPassword = ({ navigation }) => {
    const [email, onChangeEmail] = React.useState('e-mail adress');

    return (
        <View style={styles.container}>
            <Header />
            <View style={styles.infoConatiner}>
                <Text style={styles.txt}>Forgot your password? {"\n"}Type your e-mail adress and we will send you a reset link</Text>
                <TextInput
                    style={styles.input}
                    onChangeText={onChangeEmail}
                    placeholder={email}
                />
                <TouchableOpacity onPress={() => navigation.navigate('RessetPasswordConfirmed')}>
                    <View style={styles.button}>
                        <Text style={styles.btnText}>Reset my password</Text>
                    </View>
                </TouchableOpacity>
            </View>
            <View />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    infoConatiner:{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        margin: 50,
    },
    txt:{
        margin:10,
        fontFamily: 'Noto-Regular',
    },
    input: {
        height: 40,
        width: 250,
        margin: 10,
        borderWidth: 1,
        borderRadius: 8,
        padding: 10,
        fontSize: 18,
        fontFamily: 'DancingScript-Regular',
    },
    button: {
        backgroundColor: '#e93754',
        margin: 10,
        padding: 10,
        borderRadius: 8,
    },
    btnText: {
        textAlign: "center",
        fontSize: 18,
        fontFamily: 'Noto-Regular',
    },
})

export default ForgotPassword;