import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import InlineCard from '@/components/InlineCard'
import StyleCard from '@/components/StyleCard'

const index = () => {
  return (
    <ScrollView style={{ flex: 1 }}>
      <View style={{ padding: 10, gap: 10 }}>
        <InlineCard />
        <StyleCard />
      </View>
    </ScrollView>
  )
}

export default index