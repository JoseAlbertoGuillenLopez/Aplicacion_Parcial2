import React from "react";
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native'

export default function HomeScreen({navigation}){
    return(
        <View style={styles.container}>
            <Text style={styles.title}> Examen Desarrollo de Apps Moviles P2</Text>
            <Text style={styles.desc}> José Alberto Guillén López </Text>
            <Text style={styles.desc}> 5B TI BIS </Text>

            <TouchableOpacity  onPress={() => navigation.navigate("ExampleEvent", {nombre: "Jose Alberto Guillen Lopez"})}>
                <Text style={styles.bot}> Ir a Eventos </Text>
            </TouchableOpacity>

            <TouchableOpacity  onPress={() => navigation.navigate("Counter")}>   
                <Text style={styles.bot}> Ir a Contador </Text>
            </TouchableOpacity>

            <TouchableOpacity  onPress={() => navigation.navigate("AboutMeScreen")}>   
                <Text style={styles.bot}> Ir a AboutMe </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: 'center',
        padding: 24,
        backgroundColor: '#E8F4F8',
        alignItems: 'center',
    },
    title:{
        fontSize: 28,
        color: '#1A5F7A',
        textAlign: 'center',
        fontWeight: 'bold',
        marginBottom: 16,
    },
    desc:{
        marginTop: 24,
        fontSize: 15,
        fontWeight: 'bold',
        color: '#1A5F7A',
        textAlign: 'center',
        marginBottom: 8,
    },
    bot:{
        backgroundColor: '#2E8B9E',
        padding: 14,
        marginTop: 16,
        borderRadius: 12,
        color: 'white',
        fontWeight: '600',
        fontSize: 16,
    }
}
);