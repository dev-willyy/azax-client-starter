import { Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native'
import React, { useState } from 'react'
import { styles } from './textInput.style';
import { Ionicons } from '@expo/vector-icons';

type KeyboardType = 'default' | 'email-address' | 'numeric' | 'password';
type InputMode = 'text' | 'decimal' | 'tel'


interface TextInputFieldProps {
  keyboardType?: KeyboardType;
  placeholder?: string,
  label?: string,
  onChangeText?: (text: string) => void;
  // inputMode?: InputMode
}

const TextInputField: React.FC<TextInputFieldProps> = ({ keyboardType, placeholder, label, onChangeText, ...rest }) => {
  const [value, setValue] = useState("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  }
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          keyboardType={keyboardType === 'password' ? 'default' : keyboardType}
          secureTextEntry={keyboardType === 'password' ? !showPassword : false}
          placeholder={placeholder}
        // inputMode={inputMode}
        // value={value}
        // onChangeText={(text) => {
        //   setValue(text);
        //   onChangeText(text);
        // }}
        />
        {keyboardType === 'password' && (
          <TouchableWithoutFeedback onPress={toggleShowPassword}>
            <Ionicons
              name={showPassword ? 'eye-off' : 'eye'}
              size={20}
              color="black"
              style={styles.icon}
            />
          </TouchableWithoutFeedback>
        )}
      </View>
    </View>
  )
}

export default TextInputField