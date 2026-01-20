import Colors from "@/constants/Colors";
import { StyleSheet } from "react-native";
import ForgotPassword from "../forgotPassword";

export const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: Colors.black,
    height: "100%",
    paddingHorizontal: 25,
    paddingVertical: 30,
    flexDirection: "column",
    justifyContent: "space-between",
  },
  signInContainer: {
    marginBottom: 30,
  },
  welcomeBack: {
    color: Colors.white,
    fontSize: 25,
    fontFamily: "HelveticaBold",
  },
  signIn: {
    color: Colors.white,
    fontSize: 18,
    paddingTop: 5,
    paddingBottom: 10,
  },
  forgotPassword: {
    color: Colors.primary,
    fontSize: 18,
    fontFamily: "Helvetica",
    textAlign: "right",
    marginBottom: 30,
  },
  textInput: {
    backgroundColor: Colors.white,
    borderWidth: 2,
    borderRadius: 5,
    borderColor: Colors.white,
    paddingHorizontal: 10,
    fontSize: 20,
    height: 50,
  },
  signUpContainer: {
    flexDirection: "row",
    gap: 5,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 10,
  },
  preSignUpText: {
    fontSize: 18,
    fontFamily: "Helvetica",
    color: Colors.white,
  },
  signUpText: {
    color: Colors.primary,
    fontSize: 18,
    fontFamily: "Helvetica",
  },
});
