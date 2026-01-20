import Colors from '@/constants/Colors';
import {
  FlatList,
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Coins, ICoins, IServicesData, ServicesData } from '@/mockJsonData';
import { useState } from 'react';
import { Link } from 'expo-router';

export default function HomeScreen() {
  const [showBalance, setShowbalance] = useState(true);

  const toggleShowBalance = () => setShowbalance(!showBalance);

  const renderServicesItem = ({ item }: { item: IServicesData }) => {
    return (
      <View style={styles.singleServiceContainer}>
        <MaterialCommunityIcons name="cash-multiple" size={24} color={Colors.white} />
        <Text style={{ color: Colors.white, fontFamily: 'Helvetica', fontSize: 10 }}>{item?.name}</Text>
      </View>
    );
  };

  const renderCoinMarket = ({ item }: { item: ICoins }) => {
    return (
      <View style={styles.card}>
        <Image source={item.image} />
        <View>
          <Text style={[styles.coinName]}>{item.name}</Text>
          <Text style={[styles.coinPrice]}>NGN 774.02</Text>
          <View style={{ alignItems: 'center', flexDirection: 'row' }}>
            <Text style={[styles.gain, styles.coinPercent]}>6.27%</Text>
            <MaterialCommunityIcons name="arrow-up-thin" size={20} color={Colors.gainGreen} />
          </View>
        </View>
      </View>
    );
  };

  const renderCoinLossMarket = ({ item }: { item: ICoins }) => {
    return (
      <View style={styles.card}>
        <Image source={item.image} />
        <View>
          <Text style={[styles.coinName]}>{item.name}</Text>
          <Text style={[styles.coinPrice]}>NGN 774.02</Text>
          <View style={{ alignItems: 'center', flexDirection: 'row' }}>
            <Text style={[styles.loss, styles.coinPercent]}>6.27%</Text>
            <MaterialCommunityIcons name="arrow-down-thin" size={20} color={Colors.lossRed} />
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <StatusBar barStyle={'light-content'} backgroundColor={Colors.white} animated={true} />
      <FlatList
        style={styles.container}
        data={['header', 'balance', 'services', 'allMarkets', 'topGainers', 'topLosers', 'blog']}
        keyExtractor={(item) => item}
        renderItem={({ item }) => {
          switch (item) {
            case 'header':
              return (
                <>
                  <View style={styles.balanceContainer}>
                    <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 2 }}>
                      <Text style={[styles.balance, styles.balanceText]}>Your NGN Balance </Text>
                      <TouchableOpacity onPress={toggleShowBalance}>
                        <Ionicons name={showBalance ? 'eye-sharp' : 'eye-off-sharp'} size={18} color={Colors.white} />
                      </TouchableOpacity>
                    </View>
                    <Text style={[styles.balance, styles.balanceFigure]}>
                      {showBalance ? '₦ 5,000,039.00' : '******'}
                    </Text>
                  </View>
                  <View style={styles.servicesContainer}>
                    <Text style={[styles.white, styles.serviceText]}>Services</Text>
                    <FlatList
                      data={ServicesData}
                      horizontal={false}
                      numColumns={5}
                      columnWrapperStyle={{ flex: 1, justifyContent: 'space-around' }}
                      renderItem={renderServicesItem}
                      keyExtractor={(item) => item.id}
                    />
                  </View>
                </>
              );
            case 'balance':
              return (
                <View style={{ marginHorizontal: 20 }}>
                  <View style={styles.allMarketsTextContainer}>
                    <Text style={styles.allMarketsText}>All Markets</Text>
                    <Link href={'/'}>
                      <Text style={styles.allMarketsText}>See more {'>'}</Text>
                    </Link>
                  </View>
                  <FlatList
                    data={Coins}
                    horizontal={true}
                    renderItem={renderCoinMarket}
                    keyExtractor={(item) => item.id}
                    showsHorizontalScrollIndicator={false}
                  />
                </View>
              );
            case 'topGainers':
              return (
                <View style={{ marginHorizontal: 20 }}>
                  <View style={styles.allMarketsTextContainer}>
                    <Text style={styles.allMarketsText}>Top Gainers</Text>
                    <Link href={'/'}>
                      <Text style={styles.allMarketsText}>See all {'>'}</Text>
                    </Link>
                  </View>
                  <FlatList
                    data={Coins}
                    horizontal={true}
                    renderItem={renderCoinMarket}
                    keyExtractor={(item) => item.id}
                    showsHorizontalScrollIndicator={false}
                  />
                </View>
              );
            case 'topLosers':
              return (
                <View style={{ marginHorizontal: 20 }}>
                  <View style={styles.allMarketsTextContainer}>
                    <Text style={styles.allMarketsText}>Top Losers</Text>
                    <Link href={'/'}>
                      <Text style={styles.allMarketsText}>See all {'>'}</Text>
                    </Link>
                  </View>
                  <FlatList
                    data={Coins}
                    horizontal={true}
                    renderItem={renderCoinLossMarket}
                    keyExtractor={(item) => item.id}
                    showsHorizontalScrollIndicator={false}
                  />
                </View>
              );
            case 'blog':
              return (
                <View style={{ marginHorizontal: 20 }}>
                  <View style={styles.allMarketsTextContainer}>
                    <Text style={styles.allMarketsText}>Azax Blog</Text>
                  </View>
                  {/* <FlatList
                    data={Coins}
                    horizontal={true}
                    renderItem={renderCoinLossMarket}
                    keyExtractor={(item) => item.id}
                    showsHorizontalScrollIndicator={false}
                  /> */}
                  <View style={{ backgroundColor: Colors.grey }}>
                    <View style={{ padding: 10, borderRadius: 20 }}>
                      <Text style={{ fontFamily: 'HelveticaBold', fontSize: 16 }}>
                        Understanding cryptocurrency: A Beginner's Introduction.
                      </Text>
                    </View>
                    <View></View>
                  </View>
                  <View style={{ height: 30 }}></View>
                </View>
              );
            default:
              return null;
          }
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  white: {
    color: Colors.white,
  },
  safeAreaView: {
    backgroundColor: Colors.lightBlack,
    color: Colors.white,
    flex: 1,
  },
  container: {
    flex: 1,
  },

  flex: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 0.75,
  },

  balanceContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 30,
    gap: 5,
  },
  balance: {
    color: Colors.white,
  },
  balanceText: {
    fontFamily: 'Helvetica',
    fontSize: 18,
  },
  balanceFigure: {
    fontFamily: 'HelveticaBold',
    fontSize: 25,
  },
  servicesContainer: {
    borderWidth: 1,
    borderColor: Colors.white,
    borderRadius: 10,
    marginHorizontal: 20,
    padding: 10,
    flex: 1,
  },
  singleServiceContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    padding: 10,
    gap: 8,
    margin: 5,
  },
  serviceText: {
    fontSize: 18,
    fontFamily: 'HelveticaBold',
  },
  allMarketsTextContainer: {
    paddingTop: 20,
    paddingBottom: 10,
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  allMarketsText: {
    color: Colors.primary,
    fontFamily: 'Helvetica',
    fontSize: 18,
  },
  card: {
    borderRadius: 10,
    backgroundColor: Colors.grey,
    padding: 10,
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginRight: 5,
  },
  coinName: {
    fontFamily: 'HelveticaBold',
    fontSize: 17,
  },
  coinPrice: {
    paddingVertical: 3,
    // fontWeight: 'bold'
  },
  coinPercent: {},
  loss: {
    color: Colors.lossRed,
  },
  gain: {
    color: Colors.gainGreen,
  },
});
