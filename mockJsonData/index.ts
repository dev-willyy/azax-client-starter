import { ReactNode } from "react";
import { string } from "prop-types";

export interface IServicesData {
  id: string;
  name: string;
  link: string;
  icon: ReactNode;
}
export interface ICoins {
  id: string;
  name: string;
  link: string;
  image: any;
}

export interface ProfileScreenDataType {
  id: string,
  name: string,
  link: string,
  icon: any[],
}

export type ProfileInformationType = {
  username: string,
  first_name: string,
  last_name: string,
  email: string,
  phone_number: string,
}

export const ServicesData: IServicesData[] = [
  { id: "1", name: "Deposit", link: "", icon: "" },
  { id: "2", name: "Withdraw", link: "", icon: "" },
  { id: "3", name: "Buy", link: "", icon: "" },
  { id: "4", name: "Sell", link: "", icon: "" },
  { id: "5", name: "Transfer", link: "", icon: "" },
  { id: "6", name: "Swap", link: "", icon: "" },
  { id: "7", name: "Save", link: "", icon: "" },
  { id: "8", name: "Stake", link: "", icon: "" },
  { id: "9", name: "Bills", link: "", icon: "" },
  { id: "10", name: "Cards", link: "", icon: "" },
];

export const Coins: ICoins[] = [
  {
    id: "1",
    name: "Bitcoin",
    link: "",
    image: require("../assets/images/btc.png"),
  },
  {
    id: "2",
    name: "Cardano",
    link: "",
    image: require("../assets/images/cardano.png"),
  },
  {
    id: "3",
    name: "BNB",
    link: "",
    image: require("../assets/images/bnb.png"),
  },
  {
    id: "4",
    name: "USDT",
    link: "",
    image: require("../assets/images/usdt.png"),
  },
  {
    id: "5",
    name: "TRON",
    link: "",
    image: require("../assets/images/tron.png"),
  },
];

export const ProfileScreenData: ProfileScreenDataType[] = [
  {
    id: "1",
    name: "Personal Information",
    link: "",
    icon: ["account", "chevron-right"],
  },
  {
    id: "2",
    name: "Bank Details",
    link: "",
    icon: ["bank-outline", "chevron-right"],
  },
  {
    id: "3",
    name: "Notifications",
    link: "",
    icon: ["bell", "chevron-right"],
  },
  {
    id: "4",
    name: "Account Verification",
    link: "",
    icon: ["account-check", "chevron-right"],
  },
  {
    id: "5",
    name: "Settings",
    link: "",
    icon: ["cog", "chevron-right"],
  },
  {
    id: "6",
    name: "Security",
    link: "",
    icon: ["shield-check", "chevron-right"],
  },
  {
    id: "7",
    name: "Delete Account",
    link: "",
    icon: ["trash-can", "chevron-right"],
  }
]

export const ProfileInformation: ProfileInformationType = {
  username: "@v36ana220H",
  first_name: "Hossanadev",
  last_name: "Anonymous",
  email: "v36ana220H@uk.com",
  phone_number: "1234567890",
}