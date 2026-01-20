import { View, Text, SafeAreaView } from 'react-native'
import React from 'react'
import { styles } from './signUp.style'
import { Link } from 'expo-router'
import Colors from '@/constants/Colors'
import TextInputField from '@/components/textInput'
import Button from '@/components/button'
import StaatusBar from '@/components/statusBar'

const SignUp = () => {
  return (
    <>
      <SafeAreaView style={styles.container}>
        <StaatusBar />
        <View style={styles.mainContainer}>
          <View>
            <View style={styles.signUpContainer}>
              <Text style={styles.createAnAccountText}>Create an AZAX account 🤩</Text>
              <Text style={styles.afterCreateAnAccountText}>Book your next adventure with ease!</Text>
            </View>

            <View>
              <TextInputField placeholder='Username' label={"Username"} />
              {/* <TextInputField placeholder='First Name' />
              <TextInputField placeholder='Last Name' /> */}
              <TextInputField placeholder='Email' label={'Email'} />
              <TextInputField keyboardType='password' placeholder='Create Password' label={"Create Password"} />
              <TextInputField keyboardType='password' placeholder='Confirm Password' label={"Confirm Password"} />
              <Button name='Create Account' onPress={() => { }} />
            </View>
          </View>
          <View style={styles.signInContainer}>
            <Text style={styles.preSignInText}>Already have an account?</Text>
            <Link href="/(auth)/login" style={styles.signInText}>Sign In</Link>
          </View>
        </View>
      </SafeAreaView>
    </>
  )
}

export default SignUp