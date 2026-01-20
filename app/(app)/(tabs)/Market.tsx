import MarketCoin from '@/components/marketCoin';
import { SearchInput } from '@/components/search';
import Colors from '@/constants/Colors';
import { Coins, ICoins } from '@/mockJsonData';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


export default function MarketScreen() {
  const renderMarket = ({ item }: { item: ICoins }) => {
    return (
      <MarketCoin item={item} />
    )
  }
  return (
    <View style={styles.container}>
      <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, }}>
        <TouchableOpacity style={{ flex: 1, alignItems: 'center' }}>
          <Text style={{ color: Colors.primary, fontFamily: 'HelveticaBold' }}>All</Text>
        </TouchableOpacity>
        <TouchableOpacity style={{ flex: 1, alignItems: 'center' }}>
          <Text style={{ color: Colors.white, fontFamily: 'HelveticaBold' }}>USDT</Text>
        </TouchableOpacity>
        <TouchableOpacity style={{ flex: 1, alignItems: 'center' }}>
          <Text style={{ color: Colors.white, fontFamily: 'HelveticaBold' }}>NGN</Text>
        </TouchableOpacity>
      </View>
      <View style={{ flex: 1, marginVertical: 20 }}>
        <MarketCoin item={{ name: 'GELT/TRC 20', id: '1', image: require("../../../assets/images/gelt.png"), }} />
      </View>
      <View style={{ flex: 1 }}>
        <SearchInput onSearch={() => { }} onClear={() => { }} placeholder={'Search Market...'} />
      </View>
      <FlatList
        data={Coins}
        renderItem={renderMarket}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: Colors.lightBlack
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  }
});
