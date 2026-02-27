import React from "react";
import { StyleSheet, View, Text, TouchableOpacity, Image, ScrollView } from "react-native";

export default function FoodFav({ navigation }) {
    return (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
            <View style={styles.header}>
                <Text style={styles.title}>About Me</Text>
                <Text style={styles.subtitleMain}> Películas Favoritas</Text>
            </View>

            <Text style={styles.foodTitle}>Culiacan vs Mazatlan</Text>
            <Image 
                source={require('../assets/CvsM.jpg')} 
                style={styles.foodImage}
                resizeMode="cover"
            />

            <Text style={styles.foodTitle}>El de los lentes Carrera</Text>
            <Image 
                source={require('../assets/lentes.jpg')} 
                style={styles.foodImage}
                resizeMode="cover"
            />

            <Text style={styles.foodTitle}>HoodWinked</Text>
            <Image 
                source={require('../assets/busa.jpg')} 
                style={styles.foodImage}
                resizeMode="cover"
            />
            <View style={styles.divider} />
            
            <TouchableOpacity style={styles.btnHome} onPress={() => navigation.navigate("AboutMe")}>
                <Text style={styles.buttonText}>Volver a About Me</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scrollContainer: {
        paddingVertical: 40,
        paddingHorizontal: 20,
        backgroundColor: '#F2EAE0',
        alignItems: 'center', 
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#1A0057',
    },
    subtitleMain: {
        fontSize: 20,
        textAlign: 'center',
        color: '#2789BE',
        marginBottom: 30,
    },
    foodTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#054669',
        marginTop: 10,
        marginBottom: 10,
    },
    foodImage: {
        width: 200,      
        height: 150,
        borderRadius: 15, 
        marginBottom: 20,
    },
    btnHome: {
        backgroundColor: '#6c757d',
        padding: 16,
        borderRadius: 12,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    divider: {
        width: '100%',
        height: 1,
        backgroundColor: '#2789BE',
        marginVertical: 20,
    },
});