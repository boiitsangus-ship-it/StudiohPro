import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import SequencerScreen from '../screens/SequencerScreen';
import MixerScreen from '../screens/MixerScreen';
import EffectsScreen from '../screens/EffectsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName = 'music-box';
          if (route.name === 'Mixer') iconName = 'tune';
          if (route.name === 'Effects') iconName = 'waveform';
          return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
        },
        headerShown: false,
        tabBarActiveTintColor: '#FF6B6B',
        tabBarStyle: { backgroundColor: '#2d2d2d' },
      })}
    >
      <Tab.Screen name="Sequencer" component={SequencerScreen} />
      <Tab.Screen name="Mixer" component={MixerScreen} />
      <Tab.Screen name="Effects" component={EffectsScreen} />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainApp" component={BottomTabNavigator} />
    </Stack.Navigator>
  );
}
