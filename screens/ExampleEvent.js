import React from "react";
import { Alert, StyleSheet, Touchable, TouchableOpacity } from "react-native";
import { View,Text,Button } from "react-native";

export default function EventsExample({navigation,route}){
    const {nombre} = route.params;
    const total = route.params?.total;
    const handleShowData = () => {
        Alert.alert(`Datos Recibidos`, `Nombre: ${nombre}\nContador: ${total}`);
    };

    return(
        
        <View style={styles.container}>

            <Text style={styles.title}> Ejemplo de evento</Text>

            <Text style={styles.Text}>Hola {nombre}</Text>

            {total !== undefined && (
                <Text style={styles.Text}>Contador Recibido: {total}</Text>
            )}       

            <TouchableOpacity onPress={(handleShowData)}>
                <Text style={styles.boton}>Presioname</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.buttonSecondary} onPress={() => navigation.navigate("Home")}>
                <Text style={styles.buttonText}>Volver a Home</Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        backgroundColor:"#F2EAE0",
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    title:{
        fontSize:24,
        fontWeight:'bold',
        color:'#1a0057',
        textAlign: 'center'
    },
    boton:{
        backgroundColor: '#ff8622', 
        padding: 15,
        borderRadius: 10,
        marginVertical: 10,
        alignItems: 'center',
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    buttonSecondary: {
        backgroundColor: '#6c757d', 
        padding: 15,
        borderRadius: 10,
        marginVertical: 10,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    Text:{
        fontSize: 20,
        color: "#2187be",
        textAlign: 'center',
        marginBottom: 20,
        textDecorationLine: 'underline',

    }
})  