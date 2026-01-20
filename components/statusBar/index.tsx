import { StatusBar } from 'react-native'
import React from 'react'
import Colors from '@/constants/Colors'

const StaatusBar = () => {
  return (
    <StatusBar barStyle={'light-content'} backgroundColor={Colors.white} animated={true} />
  )
}

export default StaatusBar