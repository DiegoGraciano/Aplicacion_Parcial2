import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import ExampleEvent from '../screens/ExampleEvent';
import Counter from '../screens/counter';
import AboutMe from '../screens/aboutme';
import FoodFav from '../screens/FoodFav';
import MovieFav from '../screens/MovieFav';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ title: 'Inicio' }} 
      />
      <Stack.Screen 
        name="ExampleEvent" 
        component={ExampleEvent} 
        options={{ title: 'Eventos' }} 
      />
      <Stack.Screen 
        name="Counter" 
        component={Counter} 
        options={{ title: 'Contador' }} 
      />
      <Stack.Screen 
        name="AboutMe" 
        component={AboutMe} 
        options={{ title: 'Sobre mí' }} 
      />
      <Stack.Screen 
        name="FoodFav" 
        component={FoodFav} 
        options={{ title: 'Comidas Favoritas' }} 
      />
      <Stack.Screen 
        name="MovieFav" 
        component={MovieFav} 
        options={{ title: 'Películas Favoritas' }} 
      />
    </Stack.Navigator>
  );
}