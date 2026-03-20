import { globalS } from '@/styles/global-styles';
import { useFonts } from 'expo-font';
import * as NavigationBar from 'expo-navigation-bar';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Platform, View } from 'react-native';
const isAndroid = Platform.OS === 'android';
if (isAndroid)
  NavigationBar.setBackgroundColorAsync('transparent')

const RootLayout = () => {
  const [loaded] = useFonts({
    UbuntuMono: require('../assets/fonts/UbuntuMono-Italic.ttf'),
  })
  if (!loaded) return null
  return (
    <View style={globalS.Background}>

      <Slot />
      <StatusBar style="light" />
    </View>
  )
};

export default RootLayout;