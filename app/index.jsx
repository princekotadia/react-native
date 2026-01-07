import { View, Text, StyleSheet, ImageBackground, Pressable } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

import ss from "@/assets/images/image.png"

const app = () => {
  return (
    <View style = {styles.container}>
      <ImageBackground
        source={ss}
        resizeMode='cover' 
        style = {styles.image}
      >
      <Text style = {styles.title }>Wayne Enterpises</Text>
    
      <Link href={'/menu'} style = {{marginHorizontal: 'auto'}} asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Menu</Text>
        </Pressable>
      </Link>

      <Link href='/contact' style={{marginHorizontal: 'auto'} } asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Contact Us</Text>
        </Pressable>
      </Link>

      </ImageBackground>
    </View>
  )
}

export default app


const styles = StyleSheet.create({
   container: {
    flex: 1,
    flexDirection: 'column',
   },

   image: {
    width: '100%',
    height: '100%',
    flex: 1,
    resizeMode:'contain',
    justifyContent: 'center',
   },

   title: {
    color: 'rgba(0, 0, 0, 1)',
    fontSize: 42,
    fontWeight: 'bold',
    textAlign: 'center',
    backgroundColor: '#6c757d',
    marginBottom: 400,
   },

   button: {
    height: 50,
    width: 150,
    borderRadius: 20,
    justifyContent: 'center',
    backgroundColor: '#6c757d',
    padding: 6,
    marginVertical: 10,
   },

   buttonText: {
    color: 'black',
    fontSize: 16 ,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 4,
   },
}) 