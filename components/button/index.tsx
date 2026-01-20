import { Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from './button.style'

interface ButtonProps {
  name: string
  onPress: () => void
}
const Button: React.FC<ButtonProps> = ({ name, onPress }) => {
  return (
    <TouchableOpacity onPressIn={onPress} style={styles.buttonContainer}>
      <Text style={styles.button}>
        {name}
      </Text>
    </TouchableOpacity>
  )
}

export default Button