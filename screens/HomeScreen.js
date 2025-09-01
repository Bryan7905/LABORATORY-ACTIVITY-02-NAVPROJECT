import React from 'react';
import { View, Text, Button, Image, ScrollView, StyleSheet } from 'react-native';

const HomeScreen = ({ navigation }) => {
  return (
      <View style={styles.container}>
        <ScrollView vertical>
        <Text style={styles.welcome}>Welcome to the Home Screen!</Text>
        <Image
          source={{ uri: 'https://tse3.mm.bing.net/th/id/OIP.S1RnXRLDL_ZPuWi3vzTq-wHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3' }}
          style={styles.logo}
        />
        <Button
          title="Go Back to Login"
          onPress={() => navigation.navigate('Login')}
        />
        </ScrollView>
      </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 20 },
  welcome: { fontSize: 20, marginBottom: 20 },
  logo: { width: 300, height: 100, marginBottom: 20 }
});

export default HomeScreen;
