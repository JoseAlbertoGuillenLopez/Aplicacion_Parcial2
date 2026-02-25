import React from "react";
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native'

export default function FoodFavScreen({navigation}){
    return(
        <View style={styles.container}> 
            <Text style={styles.title}> Mis comidas favoritas </Text>
            
            <Image style={styles.image} source={require('../assets/pizza.jpg')}/>
            <Text style={styles.title2}> Pizza </Text>
            
            <Image style={styles.image} source={require('../assets/tacos.jpg')}/>
            <Text style={styles.title2}> Tacos </Text>
            
            <Image style={styles.image} source={require('../assets/chilaquiles.jpg')}/>
            <Text style={styles.title2}> Chilaquiles </Text>
            <TouchableOpacity onPress={() => navigation.navigate("AboutMeScreen")}>
                <Text style={styles.bot}> Volver a About Me Screen </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        padding: 20,
        backgroundColor: '#FFF3E0',
        alignItems: 'center',
    },
    title:{
        fontSize: 24,
        color: 'orange',
        textAlign: 'center',
        fontWeight: 'bold',
        marginTop: 16,
        marginBottom: 10,
    },
    title2:{
        fontSize: 20,
        color: 'orange',
        textAlign: 'center',
        fontWeight: 'bold',
        marginBottom: 8,
    },
    bot:{
        backgroundColor: 'orange',
        padding: 12,
        marginTop: 15,
        borderRadius: 12,
        color: 'white',
        fontWeight: '600',
        fontSize: 14,
    },
    image:{
        width: 120,
        height: 120,
        borderRadius: 12,
        marginTop: 12,
    }
}
);