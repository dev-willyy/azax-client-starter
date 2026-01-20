import React from 'react';
import {View, Text, StyleSheet} from "react-native";
import {useLocalSearchParams} from "expo-router";
import { useNavigation } from '@react-navigation/native';
import PersonalInformation from "@/app/profile/PersonalInformation";
import BankDetails from "@/app/profile/BankDetails";
import Colors from "@/constants/Colors";

const SingleProfile = () => {
    const {id} = useLocalSearchParams();
    const navigation = useNavigation();
    React.useLayoutEffect(() => {
        navigation.setOptions({
            headerTitle: () => <Text />,
            headerTintColor: Colors.grey,
            headerStyle: { backgroundColor: Colors.black },
        });
    }, [navigation]);
    const renderScreen = (id: string) => {
        switch(id) {
            case "1":
                return <PersonalInformation />;
            case "2":
                return <BankDetails />;
            case "3":
                return <Text>{`Profile 3`}</Text>;
            case "4":
                return <Text>{`Profile 4`}</Text>;
            case "5":
                return <Text>{`Profile 5`}</Text>;
            default:
                return <Text>{`Profile ${id}`}</Text>;
        }
    }
    return (
        <View style={styles.profileScreen}>
            {renderScreen(id as string)}
        </View>
    )
}

export default SingleProfile;

const styles = StyleSheet.create({
    profileScreen: {
        flex: 1,
        backgroundColor: Colors.black,
        paddingHorizontal: 20,
    }
})