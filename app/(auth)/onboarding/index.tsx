import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { OnboardFlow } from 'react-native-onboard';
import Colors from '@/constants/Colors';
import { useRouter } from 'expo-router';

const OnboardingScreens = () => {
  const router = useRouter();
  return (
    <OnboardFlow
      style={{
        backgroundColor: Colors.black
      }}
      primaryButtonStyle={{ backgroundColor: Colors.primary }}
      paginationColor='white'
      paginationSelectedColor={Colors.primary}
      onDone={() => {
        router.replace('/(app)/(tabs)/Profile')
      }}
      pages={[
        {
          title: 'Welcome to AzaX',
          subtitle: 'Keep BTC, ETH, XRP, and any other ERC-20 based token.',
          imageUri: Image.resolveAssetSource(require("../../../assets/images/woman-with-laptop-sitting.png")).uri,
          subtitleStyle: { fontFamily: "Helvetica" },
          titleStyle: { color: Colors.white }
        },
        {
          title: '',
          subtitle: 'Receive and send money to friends!',
          imageUri: Image.resolveAssetSource(require("../../../assets/images/hands-from-laptop.png")).uri,
          subtitleStyle: { fontFamily: "Helvetica" },
          titleStyle: { color: Colors.white }
        },
        {
          title: 'Your Safety is Our Top Priority',
          subtitle: 'Our top-notch security features will keep you completely safe.',
          imageUri: Image.resolveAssetSource(require("../../../assets/images/btc-security.png")).uri,
          subtitleStyle: { fontFamily: "Helvetica" },
          titleStyle: { color: Colors.white }
        },
        {
          title: '',
          subtitle: 'Invest well, shine with Azax Finance.',
          imageUri: Image.resolveAssetSource(require("../../../assets/images/man-walking.png")).uri,
          subtitleStyle: { fontFamily: "Helvetica" },
          titleStyle: { color: Colors.white }
        }
      ]}
      type={'fullscreen'}
    />
  )
}

export default OnboardingScreens

const styles = StyleSheet.create({})