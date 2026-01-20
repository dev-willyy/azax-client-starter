import Colors from "@/constants/Colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  buttonContainer: {
    backgroundColor: Colors.white,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
  },
  button: {
    textAlign: "center",
    fontFamily: "HelveticaBold",
    fontSize: 20,
  },
});
