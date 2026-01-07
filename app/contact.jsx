import { View, Text, StyleSheet, ImageBackground  } from 'react-native'
import { Link } from 'expo-router';
import React from 'react'
import Feather from '@expo/vector-icons/Feather';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

import wayneTower from '@/assets/images/wayne-tower.png'

const contact = () => {
  return (
    <View style={styles.container}>
      <View>
        <ImageBackground 
          source = {wayneTower}
          style = {styles.image}
        />  
      </View>
    
      <View>
        <Text style = {styles.title}>Wayne Enterprises</Text>

        <View style = {styles.textBox}>
          <Text style = {styles.textTitle}>Address: </Text>
          <Text style = {styles.text}>Wayne Enterprises</Text>
          <Text style = {styles.text}>Wayne Tower, 139Kane Street</Text>
          <Text style = {styles.text}>Gotham City, New Jersey, 07001</Text>
        </View>

        <View style = {styles.textBox}>
          <Text style={styles.textTitle}>Up Time: </Text>
          <Text style={styles.text}>When the city Sleeps</Text>
        </View>
        
        <View style={styles.textBox}>
          <Text style={styles.textTitle}>Contact Us: </Text>
          <View style = {styles.iconBox}>
            <Link href="tel: 9999999999">
              <Feather name="phone-call" size={20} color="#6c757d" />
            </Link>
            <Link href="sms: 9999999999">
              <FontAwesome6 name="message" size={20} color="#6c757d" />
            </Link>
          </View>
        </View>


      </View>
      


    </View>
  )
}

export default contact


const styles = StyleSheet.create({
    container: {
        backgroundColor: '#000000',
        width: '100%',
        height: '100%',
        flexDirection: 'column'
    },
    
    image: {
      width: '100%',
      height: 250,
      resizeMode:'contain',
      justifyContent: 'center',
    },

    title: {
      color: '#ced4da',
      fontSize: 30,
      padding: 12,
      marginBottom: 20,
    },

    textTitle:{
      color: '#e0e1dd',
      fontSize: 20,
    },

    textBox: {
      padding: 12,
      marginBottom: 20,
    },

    iconBox: {
      flexDirection: 'row',
      gap: 20,
      paddingTop: 15,
    },

    text: {
        color: '#6c757d',
        fontSize: 15,
    }


})