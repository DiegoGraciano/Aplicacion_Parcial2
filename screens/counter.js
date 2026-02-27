import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function Counter({ navigation }) {
  const [count, setCount] = useState(1);

  const handleIncrement = () => setCount(count + 1);
  const handleDecrement = () => setCount(count - 1);
  const handleReset = () => setCount(0);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Counter</Text>
        <Text style={styles.value}>{count}</Text>
      </View>

      <TouchableOpacity style={styles.btnPrimary} onPress={handleIncrement}>
        <Text style={styles.btnText}>Puchame</Text>
      </TouchableOpacity>

      <View style={styles.row}>
        <TouchableOpacity style={styles.btnOutlineLeft} onPress={handleDecrement}>
          <Text style={styles.btnTextOutline}>Restar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnOutlineRight} onPress={handleReset}>
          <Text style={styles.btnTextOutline}>Reiniciar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.divider} />

      <TouchableOpacity
        style={styles.btnSend}
        onPress={() => navigation.navigate("ExampleEvent", { total: count })}>
        <Text style={styles.btnText}>Enviar contador a Eventos</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btnHome} onPress={() => navigation.navigate("Home")}>
        <Text style={styles.btnText}>Volver a Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    padding: 24, 
    backgroundColor: "#F2EAE0" 
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: { 
    fontSize: 24, 
    fontWeight: '700', 
    color: "#1a0057",
    marginBottom: 5 
  },
  value: { 
    fontSize: 64, 
    fontWeight: '800', 
    color: "#2187be" 
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5,
  },
  btnPrimary: {
    backgroundColor: '#ff8622',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 10,
  },
  btnOutlineLeft: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#ff8622',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginRight: 8,
  },
  btnOutlineRight: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#ff8622',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginLeft: 8,
  },
  btnSend: {
    backgroundColor: '#2187be',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 10,
  },
  btnHome: {
    backgroundColor: '#6c757d',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  btnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  btnTextOutline: {
    color: '#ff8622',
    fontSize: 15,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#d1c7bc',
    marginVertical: 20,
    width: '100%',
  }
});