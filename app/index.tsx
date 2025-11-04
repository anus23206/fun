import { router } from 'expo-router'
import React, { useState } from 'react'
import { Image, Modal, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Index = () => {
    const[visible, setVisible]=useState(false)
 
  return (
    <SafeAreaView className="flex-1 bg-white h-full">
      
        {/* Top Cover Image */}
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80',
          }}
          className="w-full h-[40%] "
          resizeMode="cover"
        />

        {/* Content Section */}
        <View className="px-6 mt-6 items-center">
          <Text className="font-extrabold text-gray-900 text-5xl">DoWit</Text>
           
            <Image
            source={{
              uri: 'https://cdn-icons-png.flaticon.com/512/593/593783.png',
            }}
            className="w-20 h-20 rounded-2xl mb-3"
          />

          <Text className="mt-2 text-green-600 text-lg font-semibold text-center">
            Your daily companion to get things done
          </Text>

          <Text className="text-center mt-6 text-gray-600 text-base leading-6">
            Stay on top of your goals, track progress, and organise your day effortlessly.
            Whether it’s work, study, or life — DoWit keeps you focused where it matters.
          </Text>
        </View>

        {/* Button Section */}
        <View className="px-6 mt-10 mb-16">
          <TouchableOpacity className="items-center p-4 bg-green-700 rounded-2xl shadow-md shadow-gray-400 active:opacity-80" onPress={()=>setVisible(true)}>
            <Text className="text-white font-bold text-xl">Sign Up</Text>
          </TouchableOpacity>
        </View>
        <Modal
        animationType='slide'
         visible={visible}>
           
            <View className='bg-black/50 flex-1 justify-end '>
                 <View className='bg-white py-5 px-2 h-[80%] rounded-t-3xl '>
                     <View  className='items-center absolute right-1/2'><TouchableOpacity
            onPress={() => setVisible(false)}
            className="bg-red-700 w-10 h-10 rounded-full items-center justify-center"
          >
            <Text className="text-white text-2xl font-bold">×</Text>
          </TouchableOpacity></View>
            <View className='flex-row justify-between'>
                <Text className='text-3xl font-bold text-green-700'>Sign Up</Text>
                
                 
         
                 <Image
            source={{
              uri: 'https://cdn-icons-png.flaticon.com/512/593/593783.png',
            }}
            className="w-20 h-20 rounded-2xl mb-3"
          />
            </View>

            <View className=" mt-4 py-4">
            <TextInput
              placeholder="Full Name"
              className="border border-gray-300 rounded-xl px-4 py-4 text-base"
              placeholderTextColor="#9CA3AF"
            />

            <TextInput
              placeholder="Email"
              className="border border-gray-300 rounded-xl px-4 py-4 mt-10 text-base"
              placeholderTextColor="#9CA3AF"
              keyboardType="email-address"
            />

            <TextInput
              placeholder="Password"
              className="border border-gray-300 rounded-xl px-4 py-4 mt-10 text-base"
              placeholderTextColor="#9CA3AF"
              secureTextEntry
            />
          </View>
           <TouchableOpacity onPress={()=>{return (setVisible(false) ,router.replace("/(tabs)/home"))} } className="mt-10 bg-green-700 py-4 rounded-2xl items-center shadow-sm shadow-gray-400 active:opacity-80">
            <Text className="text-white text-lg font-semibold">Create Account</Text>
          </TouchableOpacity>
          </View>
            </View>
            



        </Modal>
   
    </SafeAreaView>
  )
}

export default Index
