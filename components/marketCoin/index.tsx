import { View, Text, Image } from 'react-native'
import React from 'react'
import Colors from '@/constants/Colors'

const MarketCoin = ({ item }: { item: any }) => {
  return (
    <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 10, marginBottom: 20, marginHorizontal: 20, borderWidth: 1, borderColor: Colors.primary, borderRadius: 10, }}>
      <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, }}>
        <Image source={item.image} />
        <Text style={{ color: Colors.white, fontFamily: 'HelveticaBold', fontSize: 15 }}>{item.name}</Text>
      </View>
      <View style={{ flex: 1, alignItems: 'flex-end' }}>
        <Text style={{ color: Colors.white }}>NGN 774.02</Text>
        <View style={{ alignItems: 'center', flexDirection: 'row' }}>
          <Text style={{ color: Colors.white }}>6.27%</Text>
        </View>
      </View>
    </View>
  )
}

export default MarketCoin