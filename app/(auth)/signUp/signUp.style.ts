import Colors from "@/constants/Colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  mainContainer: {
    flex: 1,
    justifyContent: "space-between",
    padding: 20,
  },
  createAnAccountText: {
    fontFamily: "HelveticaBold",
    fontSize: 30,
    color: Colors.white,
  },
  afterCreateAnAccountText: {
    fontFamily: "Helvetica",
    fontSize: 18,
    paddingTop: 5,
    paddingBottom: 10,
    color: Colors.white,
  },
  signUpContainer: {
    marginBottom: 30,
  },
  signInContainer: {
    flexDirection: "row",
    gap: 5,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 10,
  },
  preSignInText: {
    fontSize: 18,
    fontFamily: "Helvetica",
    color: Colors.white,
  },
  signInText: {
    color: Colors.primary,
    fontSize: 18,
    fontFamily: "Helvetica",
  },
});
