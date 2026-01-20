import React from 'react'
import { Stack } from 'expo-router'
import Colors from '@/constants/Colors'

const _layout = () => {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false, headerTintColor: Colors.black }} />
    </Stack>
  )
}

export default _layout