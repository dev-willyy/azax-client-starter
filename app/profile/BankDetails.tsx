import { View, Text } from 'react-native';
import Colors from '@/constants/Colors';
const BankDetails = () => {
    return (
        <View style={{flex: 1}}>
            <Text style={{color: Colors.grey, fontSize: 20, fontFamily: "HelveticaBold", textAlign: 'center', marginTop: 25}}>
                Bank Details
            </Text>

            <View>
                <Text>Hi</Text>
            </View>
        </View>
    )
}

export default BankDetails