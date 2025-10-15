import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/images/header.png')}
        style={styles.logo}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: { width: '100%', alignItems: 'left', padding: 15, paddingTop: 25, backgroundColor: '#e93754' },
  logo: { width: 200, height: 60, resizeMode: 'contain' },
});