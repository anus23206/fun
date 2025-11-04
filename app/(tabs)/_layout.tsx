import { Tabs } from "expo-router";
import React from "react";
import { Image, View } from "react-native";

const Layout = () => {
  // This function receives uri and returns an Image component
 const tabBarIcon = (uri: any) => ({ focused }: any) => {
  return (
    <View
      style={{
        backgroundColor: focused ? "green" : "transparent",
        borderRadius: 25,
        justifyContent: "center",
        alignItems: "center",
        padding: 10, // smaller, neat
        marginBottom: -4,
        paddingHorizontal:39,
        paddingVertical: 19, // helps center icon + label visually
      marginTop:33
    }}
    >
      <Image
        source={{ uri }}
        style={{
          width: 24,
          height: 24,
          tintColor: focused ? "white" : "gray",
        }}
      />
    </View>
  );
};



  return (
   <Tabs
  screenOptions={{
    headerShown: false,
    tabBarShowLabel:false,
    tabBarStyle: {
      position: "absolute",
      bottom: 52,
      left: 20,
      right: 20,
      elevation: 0,
      backgroundColor: "white", // 👈 semi-transparent white
      borderRadius: 40,
      height: 80,
      marginHorizontal:8
    },
  }}
>


      <Tabs.Screen
       name="home"
        options={{
         
          tabBarIcon: tabBarIcon("https://cdn-icons-png.flaticon.com/512/1946/1946433.png"),
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          
          tabBarIcon: tabBarIcon("https://cdn-icons-png.flaticon.com/512/3524/3524659.png"),
        }}
      />
    </Tabs>
  );
};

export default Layout;
