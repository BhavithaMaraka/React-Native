import { StyleSheet, Text, useColorScheme } from 'react-native'
import { Link } from 'expo-router'
import ThemedView from '../components/ThemedView'
import ThemedLogo from '../components/ThemedLogo'
import { Colors } from '../constants/Colors'
import React from 'react'

const bhavithaMaraka = () => {
  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme] ?? Colors.light

  return (
    <ThemedView style={styles.container}>
      <ThemedLogo  style={styles.image} />
 
      <Text style={[styles.title, { color: theme.title }]}>Fabrics</Text>

      <Text style={[styles.subtitle, { color: theme.text }]}>reading list</Text>

      <Link href="/about" style={[styles.link, { color: theme.title, borderBottomColor: theme.title }]}>About pages</Link>
      <Link href="/contact" style={[styles.link, { color: theme.title, borderBottomColor: theme.title }]}>Contact pages</Link>
    </ThemedView>
  )
}

export default bhavithaMaraka

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 30,
    marginTop: 14,
  },
  subtitle: {
    marginTop: 10,
    marginBottom: 20,
    fontSize: 16,
  },
  image: {
    marginVertical: 12,
    width: 120,
    height: 120,
    resizeMode: 'contain',
  },
  link: {
    marginVertical: 10,
    borderBottomWidth: 1,
  }
})