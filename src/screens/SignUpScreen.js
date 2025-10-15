import React from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native";
import Header from "../../components/Header";

const SignUp = ({ navigation }) => {

    const [username, onChangeText] = React.useState('Username');
    const [email, onChangeEmail] = React.useState('e-mail adress');
    const [password, onChangePassword] = React.useState('Password');
    const [confirmPassword, onChangeConfirmPassword] = React.useState('Confirm password');


    return (
        <View style={styles.container}>
            <Header />
            <View>
                <TextInput
                    style={styles.input}
                    onChangeText={onChangeText}
                    placeholder={username}
                />
                <TextInput
                    style={styles.input}
                    onChangeText={onChangeEmail}
                    placeholder={email}
                />
                <TextInput
                    style={styles.input}
                    onChangeText={onChangePassword}
                    placeholder={password}
                    secureTextEntry={true}
                />
                <TextInput
                    style={styles.input}
                    onChangeText={onChangeConfirmPassword}
                    placeholder={confirmPassword}
                    secureTextEntry={true}
                />
                <TouchableOpacity onPress={() => navigation.navigate('MainPage')}>
                    <View style={styles.button}>
                        <Text style={styles.btnText}>Sign Up</Text>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Home')} >
                    <View style={styles.alreadyHave}>
                        <Text style={styles.alreadyHaveMainTxt}>Already have an account? <Text style={styles.alreadyHaveTxt}>Press Here</Text></Text>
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
    alreadyHave: {
        textAlign: "center",
        margin: 10,
    },
    alreadyHaveMainTxt: {
        fontFamily: 'DancingScript-Regular',
        fontSize: 20,
    },
    alreadyHaveTxt: {
        color: '#e93754',
        fontFamily: 'DancingScript-Regular',

    },
})

export default SignUp;