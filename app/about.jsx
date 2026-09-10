import { StyleSheet, Text, View, useColorScheme } from 'react-native'
import { Link } from 'expo-router'
import { Colors } from '../constants/Colors'
import React from 'react'

const About = () => {
  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme] ?? Colors.light

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}> 
      <Text style={[styles.title, { color: theme.title }]}>About page</Text>

      <Link href="/" style={[styles.link, { color: theme.title, borderBottomColor: theme.title }]}>Back Home</Link>
    </View>
  )
}

export default About

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 22,
  },
  body: {
    marginTop: 12,
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  link: {
    marginVertical: 20,
    borderBottomWidth: 1,
  }
})  
    