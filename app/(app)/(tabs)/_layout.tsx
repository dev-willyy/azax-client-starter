import React from 'react'
import { Tabs } from 'expo-router'
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { FontAwesome } from '@expo/vector-icons';
import { Fontisto } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { Image, Text, View } from 'react-native';
import HomeHeader from '@/components/headers/home';
import HeaderWithBack from '@/components/headers/HeaderWithBack';

const Layout = () => {
  return (
    <Tabs
      initialRouteName='index'
      screenOptions={{
        tabBarActiveTintColor: Colors.primary,
        tabBarLabelStyle: {
          fontFamily: "HelveticaBold",
          fontSize: 12
        },
        tabBarStyle: {
          backgroundColor: Colors.black,
          paddingVertical: 10,
          height: 80
        },
      }}>
      <Tabs.Screen
        name='index'
        options={{
          headerStyle: {
            backgroundColor: Colors.black,
            height: 120
          },
          headerTitle: () => (
            <HomeHeader />
          ),
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size, focused }) => {
            return <MaterialCommunityIcons name="home" size={25} color={Colors.white} />
          }
        }} />
      <Tabs.Screen
        name='Portfolio'
        options={{
          headerStyle: {
            backgroundColor: Colors.black,
            height: 120
          },
          headerTintColor: 'white',
          tabBarLabel: 'Portfolio',
          tabBarIcon: ({ color, size, focused }) => {
            return <Fontisto name="money-symbol" size={20} color={Colors.white} />
          }
        }} />
      <Tabs.Screen
        name='Market'
        options={{
          headerStyle: {
            backgroundColor: Colors.black,
          },
          headerTitle: () => <HeaderWithBack name='Market' goBack />,

          headerTintColor: 'white',
          tabBarLabel: 'Market',
          tabBarIcon: ({ color, size, focused }) => {
            return <FontAwesome name="shopping-bag" size={20} color={Colors.white} />
          }
        }} />
      <Tabs.Screen
        name='Discover'
        options={{
          tabBarLabel: 'Discover',
          tabBarIcon: ({ color, size, focused }) => {
            return <MaterialCommunityIcons name="map-marker" size={20} color={Colors.white} />
          },
          headerTitle: () => <HeaderWithBack name="Discover" />,
          headerStyle: { backgroundColor: Colors.black }

        }}
      />
      <Tabs.Screen
        name='Profile'
        options={{
          headerStyle: {
            backgroundColor: Colors.black,
          },
          headerTitle: () => <HeaderWithBack name='Profile' goBack />,
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size, focused }) => {
            return <FontAwesome name="user" size={20} color={Colors.white} />
          }
        }} />
    </Tabs>
  )
}



export default Layout;