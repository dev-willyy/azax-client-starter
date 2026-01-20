import Colors from "@/constants/Colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    color: Colors.white,
    fontFamily: "Helvetica",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "gray",
    backgroundColor: Colors.white,
    height: 50,
    borderRadius: 5,
    padding: 10,
  },
  input: {
    flex: 1,
    height: 40,
    fontSize: 16,
    fontFamily: "Helvetica",
  },
  icon: {
    padding: 0,
  },
});
