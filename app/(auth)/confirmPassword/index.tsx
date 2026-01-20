import { View, Text, SafeAreaView, Image, ScrollView } from 'react-native'
import React from 'react'
import { styles } from './confirmPassword.style'
import StaatusBar from '@/components/statusBar'
import TextInputField from '@/components/textInput'
import Button from '@/components/button'
import { Link, useRouter } from 'expo-router'
import Colors from '@/constants/Colors'

const ConfirmPassword = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StaatusBar />
      <ScrollView>
        <View style={styles.mainContainer}>
          <View>
            <View style={
              { alignItems: 'center', gap: 10, paddingTop: 50 }
            }>
              <View style={styles.iconContainer}>
                <Image source={require("../../../assets/images/avatar.png")} style={styles.image} />
              </View>
              <Text style={styles.forgotPasswordText}>Create New Password ?</Text>
              <Text style={{ color: Colors.white, textAlign: 'center', padding: 10 }}>Enter a new password and confirm the password for your account.</Text>
            </View>

            <TextInputField placeholder='New Password' keyboardType='default' label='New Password' />
            <TextInputField placeholder='Confirm Password' keyboardType='default' label='Confirm Password' />
            <View style={{ marginTop: 20 }}>
              <Button name='Submit' onPress={() => { }} />
            </View>

          </View>
          <View style={styles.signInContainer}>
            <Text style={styles.preSignInText}>Go back to</Text>
            <Link href="/(auth)/login" style={styles.signInText}>Sign In</Link>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default ConfirmPassword