import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


const settings = () => {
  return (
    <SafeAreaView className="flex-1 h-full ">
          <LinearGradient
          colors={["#a7f3d0", "#bfdbfe", "#dbeafe"]}

            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="flex-1 justify-center items-center"
          >
            <Text className="text-green-900 text-2xl font-bold text-center">
              Gradient Background Working Setting
            </Text>
          </LinearGradient>
        </SafeAreaView>
  )
}

export default settings