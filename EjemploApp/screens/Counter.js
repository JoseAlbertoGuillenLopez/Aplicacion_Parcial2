import React, {useState} from "react";
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';

export default function Counter({navigation}){
    
    const [count, setCount] = useState(0);
    // Crea una variable de estado llamada count y una función para actualizarla llamada setCount, con un valor inicial de 0.

    const handleSum = () =>{
        setCount(count + 1);
    }
    const handleRes = () =>{
        setCount(count - 1);
    }
    const handleRest = () =>{
        setCount(0);
    }
    return(
        <View style={styles.container}>

            <Text style={styles.title}> Contador </Text>

            <Text style={styles.value}> {count} </Text>

            <TouchableOpacity onPress={handleSum}>
                <Text style={styles.btn}>Sumar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleRes}>
                <Text style={styles.btn}>Restar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleRest}>
                <Text style={styles.btn}>Reset</Text>
            </TouchableOpacity>
            
            <Text style={styles.hint}> Aqui veremos el estado (useState).</Text>

            <TouchableOpacity onPress={() => navigation.navigate("ExampleEvent", {total: count})}>
                <Text style={styles.btn}>Enviar contador a eventos</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate("Home")}>
                <Text style={styles.btn}>Volver a home</Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        textAlign: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FCE4EC',
        padding: 24,
    },
    title:{
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 32,
        color: 'red',
    },
    value:{
        fontSize: 72,
        fontWeight: 'bold',
        color: '#EC53A0',
        marginBottom: 32,
    },
    hint:{
        fontSize: 14,
        color: '#C2185B',
        marginBottom: 24,
    },
    btn:{
        fontSize: 16,
        backgroundColor: '#C2185B',
        padding: 14,
        borderRadius: 12,
        color: 'white',
        marginBottom: 14,
        textAlign: 'center',
        fontWeight: '600',
    }
}
);