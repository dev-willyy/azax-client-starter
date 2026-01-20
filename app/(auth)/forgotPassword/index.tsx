import { View, Text, SafeAreaView } from 'react-native'
import React from 'react'
import { styles } from './forgotPassword.style'
import StaatusBar from '@/components/statusBar'
import TextInputField from '@/components/textInput'
import { Link, router, useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons';
import Colors from '@/constants/Colors'
import Button from '@/components/button'

const ForgotPassword = () => {
  const router = useRouter()
  const handleSubmitForgotPassword = () => {
    router.replace("/(auth)/confirmPassword/")
  }
  return (
    <SafeAreaView style={styles.container}>
      <StaatusBar />
      <View style={styles.mainContainer}>
        <View>
          <View style={{ alignItems: 'center', gap: 10, paddingTop: 50 }}>
            <View style={styles.iconContainer}>
              <Ionicons name="settings-outline" size={70} color="black" style={{}} />
            </View>
            <Text style={styles.forgotPasswordText}>Forgot Password ?</Text>
            <Text style={{ color: Colors.white, textAlign: 'center', padding: 10 }}>Enter your username or email address and we'll send an OTP to get back into your account.</Text>
          </View>

          <TextInputField placeholder='example@mail.com' keyboardType='email-address' label='Email' />
          <View style={{ marginTop: 20 }}>
            <Button name='Submit' onPress={handleSubmitForgotPassword} />
          </View>

        </View>
        <View style={styles.signInContainer}>
          <Text style={styles.preSignInText}>Go back to</Text>
          <Link href="/(auth)/login" style={styles.signInText}>Sign In</Link>
        </View>
      </View>
    </SafeAreaView>
  )
}

export default ForgotPassword