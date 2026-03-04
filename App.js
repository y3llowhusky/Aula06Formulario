import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TextInput, Button } from 'react-native';
import { useState } from 'react';

export default function App() {
  return (
    <View style={styles.container}>
      <Image
        source={require("./assets/Fiap-logo-novo.jpg")}
        style={styles.image}
      />
      <TextInput 
        placeholder='Digite seu nome'
        style={styles.input}
        maxLength={10}
        autoCapitalize='words'
      />

      {/* Text Input do E-mail */}
      <TextInput 
        placeholder='Digite seu e-mail'
        style={styles.input}
        maxLength={30}
        autoCapitalize='none'
      />

      {/* Botão para enviar o formulário */}
      <Button 
        title='Clique aqui para enviar'

      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    marginTop: 200,
    gap: 10
  },
  image:{
    resizeMode:"center"
  },
  input:{
    backgroundColor: "#ccc",
    width: 300,
    borderRadius: 10 
  }
});
