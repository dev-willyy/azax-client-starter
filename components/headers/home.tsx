import { Image, Text, View } from 'react-native'
import React from 'react'
import { FontAwesome, MaterialCommunityIcons } from '@expo/vector-icons'
import { styles } from './home.style'
import Colors from '@/constants/Colors'

const HomeHeader = () => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.userInfoContainer}>
        <Image style={styles.headerAvatar} source={require('../../assets/images/avatar.png')} />
        <Text style={styles.userName}>Hi, Jayden</Text>
      </View>
      <View style={styles.headerButtons}>
        <MaterialCommunityIcons name='headset' size={20} color={Colors.white} style={styles.icon} />
        <FontAwesome name='globe' size={20} color={Colors.white} style={styles.icon} />
        <MaterialCommunityIcons name='bell-outline' size={20} color={Colors.white} style={styles.icon} />
      </View>
    </View>
  )
}

export default HomeHeader