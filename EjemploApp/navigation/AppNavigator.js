import React from "react";  
import { createNativeStackNavigator } from "@react-navigation/native-stack";

//sin {} → cuando el paquete tiene una cosa principal exporta todo

 //con{} → cuando el paquete tiene muchas cosas y eliges una

import HomeScreen from "../screens/HomeScreen";
import Counter from "../screens/Counter";
import ExampleEvent from "../screens/ExampleEvent";
import AboutMeScreen from "../screens/AboutMeScreen";
import FoodFavScreen from "../screens/FoodFavScreen";
import MoviesFavScreen from "../screens/MoviesFavScreen";

const Stack = createNativeStackNavigator();
// crea un navegador y lo guarda en la variable Stack

export default function AppNavigator() {
    return (
    <Stack.Navigator initialRouteName="Home">

        <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: "Inicio" }}
        />

        <Stack.Screen
            name="ExampleEvent"
            component={ExampleEvent}
            options={{ title: "Eventos" }}
        />

        <Stack.Screen
            name="Counter"
            component={Counter}
            options={{ title: "Contador" }}
        />

        <Stack.Screen
            name="AboutMeScreen"
            component={AboutMeScreen}
            options={{ title: "About Me Screen" }}
        />

        <Stack.Screen
            name="FoodFavScreen"
            component={FoodFavScreen}
            options={{ title: "Food Fav Screen" }}
        />

        <Stack.Screen
            name="MoviesFavScreen"
            component={MoviesFavScreen}
            options={{ title: "Movies Fav Screen" }}
        />
    </Stack.Navigator>
    );
}