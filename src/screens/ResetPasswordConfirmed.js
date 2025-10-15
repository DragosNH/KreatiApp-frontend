import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

import Header from "../../components/Header";

const RessetPasswordConfirmed = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <Header />
            <View>
                <Text style={styles.txt}>We have sent you a resset link to your email.</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Home')}>
                    <View style={styles.button}>
                        <Text style={styles.btnText}>Return</Text>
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
    txt:{
        margin: 50,
        fontFamily: 'Noto-Regular',
    },
    button: {
        backgroundColor: '#e93754',
        marginLeft: 50,
        marginRight: 50,
        padding: 10,
        borderRadius: 8,
        fontFamily: 'Noto-Regular',
    },
    btnText: {
        textAlign: "center",
        fontSize: 18,
    },
});
export default RessetPasswordConfirmed;