import React from "react";
import { StyleSheet, View, Text, TouchableOpacity, Image } from "react-native";

export default function HomeScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Diego Graciano Gonzalez</Text>
            <Text style={styles.subtitle}>TI 5° Cuatrimestre</Text>

            <Image 
                source={require('../assets/yo.png')} 
                style={styles.logo}
                resizeMode="contain"
            />

            <TouchableOpacity
                style={[styles.button, styles.btnEventos]}
                onPress={() => navigation.navigate("ExampleEvent", { nombre: 'Diego' })}
            >
                <Text style={styles.buttonText}>Ir a Eventos</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.button, styles.btnContador]}
                onPress={() => navigation.navigate("Counter")}
            >
                <Text style={styles.buttonText}>Ir a Contador</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.button, styles.btnAbout]}
                onPress={() => navigation.navigate("AboutMe")}
            >
                <Text style={styles.buttonText}>Ir a About Me</Text>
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
    logo: {
        width: 200,
        height: 200,
        alignSelf: 'center',
        marginBottom: 30,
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
    btnAbout: {
        backgroundColor: '#5C3DAB',
    },
});