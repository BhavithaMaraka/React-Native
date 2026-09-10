import { Image, useColorScheme } from 'react-native'
//images
import DarkLogo from '../assets/image/logo_dark.png'
import LightLogo from '../assets/image/logo_light.png'
import React from 'react'

const ThemedLogo = ({ ...props}) => {
    const colorScheme = useColorScheme()
    const logo = colorScheme === 'dark' ? DarkLogo : LightLogo
  return (
    <Image source={logo} {...props} />
      
  );
}

export default ThemedLogo

