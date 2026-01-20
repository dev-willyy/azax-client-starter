import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { FC } from 'react'
import Colors from '@/constants/Colors'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { router } from 'expo-router'

interface IHeaderWithBackProps {
  name: string
  goBack?: boolean
}

const handleGoBack = () => {
  router.back()
}

const HeaderWithBack: FC<IHeaderWithBackProps> = ({ name, goBack }) => {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', position: 'relative', width: '100%' }}>

      <TouchableOpacity style={{ position: 'absolute', left: 0, }} onPress={handleGoBack}>
        <MaterialCommunityIcons name={'arrow-left'} size={30} color={Colors.white} />
      </TouchableOpacity>

      <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'center' }}>
        <Text style={{ color: Colors.white, fontFamily: 'HelveticaBold', fontSize: 20 }}>{name}</Text>
      </View>

    </View>
  )
}

export default HeaderWithBack

const styles = StyleSheet.create({})