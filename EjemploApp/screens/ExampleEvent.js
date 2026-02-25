import React from "react";
import {View, Text, StyleSheet, Button, Alert, TouchableOpacity} from 'react-native'

export default function EventExample({navigation,route}){
    //le pongo navigation porque la uso con stack navigator y necesito navegar a home, si no lo usara no lo pondria


    // el toucheble es un boton pero le puedo cambiar los estilos
    // le pongo padding, backgroundColor para que se muestre
    const handlePress = () =>{
        alert('Boton presionado')
    }
    const handleShowData = () =>{
        alert(`Datos recibidos\nContador: ${total}\nNombre: ${nombre}`)
        // se poner con `` para mostrar el valor de la variable total es un objeto
    }

    

    //el total es opcional porque no siempre se va a enviar, por eso se pone la condicion para mostrarlo solo si se recibe
    const {nombre} = route.params;
    const {total} = route.params;
    return(
        <View style={styles.container}>
            <Text style={styles.title}> Hola {nombre} </Text>
            <Text style={styles.title2}>Bienvendio a Example Event Screen</Text>

            {total !== undefined &&(<Text style={styles.title}> El total del contador es: {total} </Text>)}
            

            <TouchableOpacity onPress={handleShowData}>
                <Text style={styles.boton}>Mostrar datos en alert</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate("Home")}>
                <Text style={styles.boton}>Volver a home</Text>
            </TouchableOpacity>
            
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: 'center',
        padding: 24,
        backgroundColor: '#F3E5F5',
        textAlign: 'center',
        alignItems: 'center',
    },
    title:{
        marginBottom: 16,
        fontSize: 24,
        color: 'magenta',
        textAlign: 'center',
        fontWeight: 'bold',
    },
    title2:{
        marginBottom: 16,
        fontSize: 20,
        color: '#4A148C',
        textAlign: 'center',
        fontWeight: 'bold',
    },
    boton:{
        marginTop: 16,
        backgroundColor: '#7B1FA2',
        color: 'white',
        fontSize: 15,
        fontWeight: '600',
        padding: 14,
        textAlign: 'center',
        borderRadius: 12,
    }
}
);