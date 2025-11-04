import { Stack } from "expo-router";
import React from "react";

import "./global.css"; // only if you already set up Tailwind

export default function Layout() {
  return (
    
      <Stack screenOptions={{headerShown:false}}/>
     
  );
}
