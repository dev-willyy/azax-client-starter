import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import Colors from "@/constants/Colors";
import { ProfileScreenData, ProfileScreenDataType } from "@/mockJsonData";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { Entypo } from '@expo/vector-icons';
import { useAuth } from "@/context/auth";
import Button from '@/components/button';

export default function ProfileScreen() {
  const { signOut } = useAuth();
  return (
    <ScrollView style={styles.container}>
      <View style={styles.hero}>
        <Image source={{ uri: 'https://i.pravatar.cc/300' }}
          style={{ height: 65, width: 65, borderRadius: 100, position: 'relative', zIndex: 1 }}
        />
        <View>
          <Text style={styles.name}>Silent Geniuss</Text>
          <Text style={styles.gmail}>v36ana220H@annonymous.com</Text>
          <Text style={styles.kyc}>Pending KYC</Text>
        </View>
        <MaterialCommunityIcons name={'image-edit'} size={24} color={Colors.white} style={{ position: 'absolute', left: 45, bottom: 0, zIndex: 5, color: Colors.white }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 20 }}>
        {ProfileScreenData.map((item: ProfileScreenDataType, idx) => {
          return (
            <Link key={item.id} href={`/profile/${item.id}`} style={styles.card}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', backgroundColor: Colors.white, width: '100%', alignItems: 'center', borderRadius: 10, padding: 10. }}>
                <View style={{ display: 'flex', flexDirection: 'row', gap: 10, alignItems: 'center' }}>
                  <View style={{ backgroundColor: idx !== ProfileScreenData.length - 1 ? Colors.primary : Colors.lossRed, width: 50, height: 50, borderRadius: 100, justifyContent: 'center', alignItems: 'center' }}>
                    <MaterialCommunityIcons name={item.icon[0]} size={25} color={Colors.white} />
                  </View>
                  <Text style={{ color: idx !== ProfileScreenData.length - 1 ? Colors.darkGrey : Colors.lossRed, fontSize: 16, fontFamily: "Helvetica" }}>{item.name}</Text>
                </View>
                <Entypo name="chevron-small-right" size={24} color={idx !== ProfileScreenData.length - 1 ? Colors.darkGrey : Colors.lossRed} />
              </View>
            </Link>
          )
        })}
      </ScrollView>

      <Text style={{ color: Colors.grey, lineHeight: 20, fontSize: 13, fontFamily: "Helvetica", textAlign: 'center', marginTop: 20, width: '75%', alignSelf: 'center' }}>
        Please do not disclose SMS and Google Authentication
        codes to anyone, including our customer support.
      </Text>

      <View style={{ width: '75%', marginHorizontal: 'auto', marginVertical: 20, alignSelf: 'center' }}>
        <Button name='Log Out' onPress={signOut} />
      </View>

      <View style={{ height: 50 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: Colors.black,
  },
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20
  },
  name: {
    fontSize: 18,
    fontFamily: "HelveticaBold",
    color: Colors.white
  },
  gmail: {
    fontSize: 16,
    fontWeight: 'normal',
    color: Colors.white,
    fontFamily: "Helvetica"
  },
  kyc: {
    fontSize: 16,
    fontWeight: 'normal',
    color: Colors.primary,
    fontFamily: "Helvetica"
  },
  card: {
    marginVertical: 5,

  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});
