import {View, Text, Image, StyleSheet} from "react-native";
import Colors from "@/constants/Colors";
import {ProfileInformation} from "@/mockJsonData";
import {MaterialCommunityIcons} from "@expo/vector-icons";

const PersonalInformation = () => {
    return (
        <View style={{position: "relative", flex: 1}}>
            <View style={styles.updateProfile}>
                <Text style={{fontFamily: "HelveticaBold", fontSize: 20, color: Colors.grey}}>Profile</Text>
                <Image source={{uri: 'https://i.pravatar.cc/300' }}
                       style={{height: 100, width: 100, borderRadius: 100}}
                />
                <Text style={{color: Colors.grey, fontFamily: "Helvetica", fontSize: 15}}>Tap to change</Text>
            </View>
            <View style={{paddingVertical: 25}} />
            <View style={styles.profileInfo}>
                <Text style={styles.profileText}>Username:</Text>
                <Text style={styles.profileText}>{ProfileInformation.username}</Text>
            </View>
            <View style={styles.profileInfo}>
                <Text style={styles.profileText}>First Name:</Text>
                <Text style={styles.profileText}>{ProfileInformation.first_name}</Text>
            </View>
            <View style={styles.profileInfo}>
                <Text style={styles.profileText}>Last Name:</Text>
                <Text style={styles.profileText}>{ProfileInformation.last_name}</Text>
            </View>
            <View style={styles.profileInfo}>
                <Text style={styles.profileText}>Email Address:</Text>
                <Text style={styles.profileText}>{ProfileInformation.email}</Text>
            </View>
            <View style={styles.profileInfo}>
                <Text style={styles.profileText}>Phone Number:</Text>
                <Text style={styles.profileText}>{ProfileInformation.phone_number}</Text>
            </View>
            <View style={{backgroundColor: Colors.grey, padding: 10, borderRadius: 5, marginTop: 35, display: 'flex', width: '100%', flexDirection: 'row', justifyContent: 'space-between', gap: 10, position: 'absolute', bottom: 70, left: 0, right: 0}}>
                <View style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <MaterialCommunityIcons name={"information-variant"} size={24} color={Colors.white}
                                            style={{backgroundColor: Colors.primary, padding: '2.5%', borderRadius: 100, height: 40, width: 40}} />
                </View>
                <Text style={{color: Colors.darkGrey, fontFamily: "Helvetica", fontSize: 16, maxWidth: '90%'}}>
                    You can only edit your profile picture here. If you need to
                    change other information here <Text style={{color: Colors.primary}}>Contact Support</Text>
                </Text>
            </View>
        </View>
    )
}

export default PersonalInformation;

const styles = StyleSheet.create({
    updateProfile: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 16,
        backgroundColor: Colors.black,
        padding: 20,
    },
    profileInfo: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
    },
    profileText: {
        color: Colors.grey,
        fontFamily: "Helvetica",
        fontSize: 14
    }
})