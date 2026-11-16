import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const index = () => {
  return (
    <View style={{ flex: 1, padding: 10, gap: 3, flexDirection: "row" }}>
      <View style={[styles.box]} />
      <View style={[styles.box, { backgroundColor: "blue", flex: 1 }]} />
      <View style={[styles.box, { backgroundColor: "orange", flex: 2 }]} />
    </View>
  )
}

export default index

const styles = StyleSheet.create({
  box: {
    width: 100,
    height: 100,
    backgroundColor: "red"
  }
})