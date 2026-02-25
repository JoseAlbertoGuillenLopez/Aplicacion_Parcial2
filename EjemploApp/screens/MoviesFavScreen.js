import React from "react";
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native'

export default function MoviesFavScreen({navigation}){
    return(
        <View style={styles.container}> 
            <Text style={styles.title}> Mis peliculas favoritas </Text>
            
            <Image style={styles.image} source={require('../assets/lotr.jpg')}/>
            <Text style={styles.title2}> El señor de los anillos </Text>
            
            <Image style={styles.image} source={require('../assets/sherk.jpg')}/>
            <Text style={styles.title2}> Shrek </Text>
            
            <Image style={styles.image} source={require('../assets/cars.jpg')}/>
            <Text style={styles.title2}> Cars </Text>
            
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
        backgroundColor: '#F8E8E8',
        alignItems: 'center',
        paddingTop: 32,
    },
    title:{
        fontSize: 24,
        color: 'peru',
        textAlign: 'center',
        fontWeight: 'bold',
        marginTop: 16,
        marginBottom: 40,
    },
    title2:{
        fontSize: 20,
        color: 'peru',
        textAlign: 'center',
        fontWeight: 'bold',
        marginBottom: 8,
    },
    bot:{
        backgroundColor: 'peru',
        padding: 12,
        marginTop: 24,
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