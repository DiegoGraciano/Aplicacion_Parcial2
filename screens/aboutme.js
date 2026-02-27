import React from "react";
import { StyleSheet, View, Text, TouchableOpacity, Image } from "react-native";

export default function HomeScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>About Me</Text>
                <Text style={styles.subtitle}>El Apex Predator #1 de todo Durango</Text>
            </View>

            <Image 
                source={require('../assets/yo_2.png')} 
                style={styles.logo}
                resizeMode="contain"
            />

            <TouchableOpacity
                style={[styles.button, styles.btnEventos]}
                onPress={() => navigation.navigate("FoodFav")}
            >
                <Text style={styles.buttonText}>Comidas Favoritas</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.button, styles.btnContador]}
                onPress={() => navigation.navigate("MovieFav")}
            >
                <Text style={styles.buttonText}>Películas Favoritas</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btnHome} onPress={() => navigation.navigate("Home")}>
                <Text style={styles.buttonText}>Volver a Home</Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#F2EAE0',
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#1A0057',
    },
    subtitle: {
        fontSize: 18,
        textAlign: 'center',
        color: '#2789BE',
        marginBottom: 20,
    },
    button: {
        paddingVertical: 15,
        borderRadius: 12,
        marginVertical: 8,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
    },
    btnHome: {
        backgroundColor: '#6c757d',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    btnEventos: {
        backgroundColor: '#2789BE',
    },
    btnContador: {
        backgroundColor: '#FF8622',
    },
    logo: {
        width: 200,
        height: 200,
        alignSelf: 'center',
        marginBottom: 30,
    },
});