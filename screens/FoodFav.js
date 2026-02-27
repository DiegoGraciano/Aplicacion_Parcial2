import React from "react";
import { StyleSheet, View, Text, TouchableOpacity, Image, ScrollView } from "react-native";

export default function FoodFav({ navigation }) {
    return (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
            <View style={styles.header}>
                <Text style={styles.title}>About Me</Text>
                <Text style={styles.subtitleMain}>Comidas Favoritas</Text>
            </View>
                            <Text style={styles.foodTitle}>Asado Verde      Chilaquiles Verdes</Text>
            <View style={styles.row}>
                <Image 
                    source={require('../assets/asado.png')} 
                    style={styles.foodImage1}
                    resizeMode="cover"
                />

                <Image 
                    source={require('../assets/chill.png')} 
                    style={styles.foodImage2}
                    resizeMode="cover"
                />
            </View>

            <Text style={styles.foodTitle}>Tacos de Asada</Text>
            <Image 
                source={require('../assets/tecos.png')} 
                style={styles.foodImage3}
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
        marginRight: 0,
    },
    foodImage1: {
        width: 150,      
        height: 100,
        borderRadius: 15, 
        marginBottom: 50,
        flex: 1,
        borderWidth: 2,
        borderColor: '#fdd8aa',
        padding: 14,
        borderRadius: 12,
        alignItems: 'center',
        marginRight: 8,
    },
    foodImage2: {
        width: 150,      
        height: 100,
        borderRadius: 15, 
        marginBottom: 20,
        flex: 1,
        borderWidth: 2,
        borderColor: '#fdd8aa',
        padding: 14,
        borderRadius: 12,
        alignItems: 'center',
        marginLeft: 8,
    },
    foodImage3: {
        width: 180,      
        height: 120,
        borderRadius: 15, 
        marginBottom: 110,
        flex: 1,
        borderWidth: 2,
        borderColor: '#fdd8aa',
        padding: 14,
        borderRadius: 12,
        alignItems: 'center',
        marginRight: 8,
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
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 2,
    },
});