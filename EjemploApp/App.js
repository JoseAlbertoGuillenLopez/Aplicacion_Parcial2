import React from "react";
import EventExample from "./screens/ExampleEvent";

import AppNavigator from "./navigation/AppNavigator";
import { NavigationContainer } from "@react-navigation/native";


export default function App(){
  return(
      <NavigationContainer>
        <AppNavigator/>
      </NavigationContainer> 
  );
}

//NavigationContainer → es el terreno donde se construye la casa

//Stack.Navigator → son los pasillos

//Stack.Screen → son los cuartos


//export default function App(){
  //return <Counter/>;
//}