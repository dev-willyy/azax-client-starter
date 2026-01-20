import { Image, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Colors from '@/constants/Colors'
import { Link } from 'expo-router'
import { styles } from './login.styles'
import { useAuth } from '@/context/auth'
import TextInputField from '@/components/textInput'
import Button from '@/components/button'
import StaatusBar from '@/components/statusBar'

const Login = () => {
  const { signIn } = useAuth();
  return (
    <SafeAreaView style={{ backgroundColor: Colors.black }}>
      <StaatusBar />
      <View style={styles.mainContainer}>
        <View>
          <View style={styles.signInContainer}>
            <Text style={styles.welcomeBack}>Hello, Welcome Back! ✌</Text>
            <Text style={styles.signIn}>
              Sign in to your account
            </Text>
          </View>
          <View>
            <TextInputField keyboardType='default' placeholder='Name' label={"Name"} />
            <TextInputField keyboardType='password' placeholder='Password' label={"Password"} />
            <View>
              <Link href={'/(auth)/forgotPassword'} style={styles.forgotPassword}>Forgot Password ?</Link>
            </View>

          </View>
          <View>
            <Button name="Sign In" onPress={signIn} />
          </View>
        </View>
        <View style={styles.signUpContainer}>
          <Text style={styles.preSignUpText}>Don't have an account?</Text>
          <Link href='/(auth)/signUp/' style={styles.signUpText}>Sign Up</Link>
        </View>
      </View>
    </SafeAreaView>
  )
}

export default Login;