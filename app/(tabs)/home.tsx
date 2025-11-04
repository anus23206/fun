import { dailyChallenges } from "@/lib/data";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { FlatList, Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  return (
    <SafeAreaView className="flex-1 h-full">
      <LinearGradient
       colors={["#a7f3d0", "#bfdbfe", "#dbeafe"]}

        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="items-center"
      >
        <View className="items-center mt-4 mb-2 py-0.5">
          <Image
            source={{
              uri: "https://cdn.pixabay.com/photo/2016/02/10/20/00/symbol-of-infinity-of-autism-1192408_1280.png",
            }}
            className="w-24 h-24"
            resizeMode="contain"
          />
          <Text className="text-2xl font-semibold mt-2 text-gray-800">
            Daily Challenges
          </Text>
        </View>
   
      <FlatList
  data={dailyChallenges}
  keyExtractor={(item) => item.id.toString()}
  renderItem={({ item }) => (
    <View className="p-3">
      <Image source={{ uri: item.image }} className="w-full h-48 rounded-xl" />
      <Text className="text-xl font-bold mt-2">{item.title}</Text>
      <Text className="text-gray-600">{item.description}</Text>
    </View>
  )}
/>


      </LinearGradient>
    </SafeAreaView>
  );
};

export default Home;
