import React from "react";
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native'

export default function AboutMeScreen({navigation}){
    return(
        <View style={styles.container}> 
            <Text style={styles.title}> Bienvendio a About Me Screen </Text>
            <Text style={styles.desc}> Me llamo José Alberto Guillén López, tengo 16 años, soy de Durango, México y estoy estudiando TI en la UTD </Text>
            <TouchableOpacity onPress={()=> navigation.navigate("FoodFavScreen")}>
                <Text style={styles.bot}> Ir a Food Favorite Screen </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={()=> navigation.navigate("MoviesFavScreen")}>
                <Text style={styles.bot}> Ir a Movie Favorite Screen </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate("Home")}>
                <Text style={styles.bot}> Volver a Home </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: 'center',
        padding: 24,
        backgroundColor: '#E8F5E9',
        alignItems: 'center',
    },
    title:{
        fontSize: 26,
        color: 'teal',
        textAlign: 'center',
        fontWeight: 'bold',
        marginBottom: 20,
    },
    desc:{
        marginTop: 20,
        fontSize: 15,
        color: '#008f4c',
        textAlign: 'center',
        marginBottom: 24,
    },
    bot:{
        backgroundColor: '#2E7D32',
        padding: 14,
        marginTop: 12,
        borderRadius: 12,
        color: '#FFFFFF',
        fontWeight: '600',
        fontSize: 15,
    }
}
);