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
  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: "auto",
    width: 120,
    height: 120,
    marginBottom: 70,
    // backgroundColor: Colors.gainGreen,
  },
  image: {
    objectFit: "cover",
    width: undefined,
    height: undefined,
  },
  createAnAccountText: {
    fontFamily: "HelveticaBold",
    fontSize: 30,
    color: Colors.white,
  },
  afterCreateAnAccountText: {
    fontFamily: "Helvetica",
    fontSize: 18,
    color: Colors.white,
  },
  signUpContainer: {
    marginBottom: 2,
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
  forgotPasswordText: {
    fontSize: 25,
    fontFamily: "HelveticaBold",
    color: Colors.white,
  },
  signInText: {
    color: Colors.primary,
    fontSize: 18,
    fontFamily: "Helvetica",
  },
});
