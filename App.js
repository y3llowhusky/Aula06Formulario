import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TextInput, Button } from 'react-native';
import { useState } from 'react';
import RenderizarDados from './components/RenderizarDados'

export default function App() {
  const[nomeAluno, setNomeAluno]=useState("")
  const[emailAluno, setEmailAluno]=useState("")
  const[mostrarDados, setMostrarDados]=useState(false)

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
        onChangeText={setNomeAluno}
      />

      {/* Text Input do E-mail */}
      <TextInput 
        placeholder='Digite seu e-mail'
        style={styles.input}
        maxLength={30}
        autoCapitalize='none'
        onChangeText={setEmailAluno}
      />

      {/* Botão para enviar o formulário */}
      <Button 
        title='Clique aqui para enviar'
        onPress={()=>{setMostrarDados(!mostrarDados)}}
      />

      {mostrarDados&&<RenderizarDados nAluno={nomeAluno} eAluno={emailAluno}
      
      />}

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
