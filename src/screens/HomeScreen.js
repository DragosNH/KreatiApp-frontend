import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity} from 'react-native';
import Header from '../../components/Header';

export default function HomeScreen({ navigation }) {

  const [username, onChangeText] = React.useState('Username');
  const [password, onChangePassword] = React.useState('Password');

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
          onChangeText={onChangePassword}
          placeholder={password}
          secureTextEntry={true}
        />
        <TouchableOpacity onPress={() => navigation.navigate('MainPage')}>
          <View style={styles.button}>
            <Text style={styles.btnText}>Login</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
          <View style={styles.buttonSign}>
            <Text style={styles.btnText}>Sign Up</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
          <View style={styles.forgotPass}>
            <Text style={styles.forgotPassMainTxt}>Forgot your password? <Text style={styles.forgotPassTxt}>Press Here</Text></Text>
          </View>
        </TouchableOpacity>
      </View>
      <View />
    </View>


  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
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
    fontFamily: 'Noto-Regular'
  },
  buttonSign: {
    borderWidth: 5,
    margin: 10,
    padding: 6,
    borderRadius: 8,
    borderColor: '#e93754',
  },
  forgotPass: {
    textAlign: "center",
    margin: 10,
  },
  forgotPassMainTxt:{
    fontFamily: 'DancingScript-Regular',
    fontSize: 20,
  },
  forgotPassTxt: {
    color: '#e93754',
    fontFamily: 'DancingScript-Regular',
  },
});
