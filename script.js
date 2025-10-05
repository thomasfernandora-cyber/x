// script.js - Contiene las pantallas y componentes de la aplicación.
import React, { useState, useEffect, useCallback } from "react";
import {
  View, Text, FlatList, StyleSheet, Image, Pressable, TextInput,
  ScrollView, Alert, ActivityIndicator, RefreshControl,
} from "react-native";
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import * as api from "./api"; // Importamos todas las funciones de nuestra api.js

// --- Estilos Centralizados ---
const styles = StyleSheet.create({
  // Contenedores y Layout
  container: { flex: 1, backgroundColor: '#121212' },
  contentContainer: { padding: 20 },
  header: { fontSize: 32, fontWeight: 'bold', color: 'white', marginBottom: 20, textAlign: 'center' },
  // Tarjeta de Producto
  card: { backgroundColor: '#1e1e1e', borderRadius: 15, overflow: 'hidden', marginBottom: 20, elevation: 5 },
  cardImage: { width: '100%', height: 200 },
  cardContent: { padding: 15 },
  cardTitle: { fontSize: 20, fontWeight: 'bold', color: 'white' },
  cardDetails: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  cardText: { fontSize: 16, color: '#b0b0b0' },
  cardActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 15 },
  // Botones
  button: { borderRadius: 10, overflow: 'hidden' },
  buttonInner: { paddingVertical: 10, paddingHorizontal: 20 },
  buttonText: { color: 'white', fontWeight: 'bold', textAlign: 'center' },
  // Formulario
  formContainer: { flex: 1, justifyContent: 'center' },
  input: {
    backgroundColor: '#1e1e1e', color: 'white', padding: 15,
    borderRadius: 10, fontSize: 16, marginBottom: 15,
  },
  // Indicadores
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#121212' },
  emptyText: { color: '#888', textAlign: 'center', marginTop: 50, fontSize: 18 }
});

// --- Pantalla: Lista de Productos ---
export const ListaProductos = ({ navigation }) => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const cargarProductos = async () => {
    const data = await api.obtenerProductos();
    setProductos(data);
    setLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      cargarProductos();
    }, [])
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    cargarProductos().then(() => setRefreshing(false));
  }, []);

  const handleEdit = (producto) => {
    navigation.navigate('Gestionar Producto', { producto });
  };
  
  const handleDelete = (id) => {
    Alert.alert(
      "Confirmar Eliminación",
      "¿Estás seguro de que quieres eliminar este producto?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Eliminar", style: "destructive", onPress: async () => {
            const resultado = await api.eliminarProducto(id);
            if (resultado.success) {
              Alert.alert("Éxito", "Producto eliminado correctamente.");
              cargarProductos();
            } else {
              Alert.alert("Error", resultado.error);
            }
        }},
      ]
    );
  };
  
  if (loading) {
    return <View style={styles.loader}><ActivityIndicator size="large" color="#8A2BE2" /></View>;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={productos}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.contentContainer}
        ListHeaderComponent={<Text style={styles.header}>Inventario Épico</Text>}
        ListEmptyComponent={<Text style={styles.emptyText}>No hay productos todavía. ¡Añade uno!</Text>}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.imagen_url || 'https://via.placeholder.com/400' }} style={styles.cardImage} />
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{item.nombre}</Text>
              <View style={styles.cardDetails}>
                <Text style={styles.cardText}>Precio: ${item.precio}</Text>
                <Text style={styles.cardText}>Stock: {item.cantidad}</Text>
              </View>
              <View style={styles.cardActions}>
                 <Pressable style={styles.button} onPress={() => handleEdit(item)}>
                    <LinearGradient colors={['#3a3a3a', '#1e1e1e']} style={styles.buttonInner}>
                      <Text style={styles.buttonText}>Editar</Text>
                    </LinearGradient>
                  </Pressable>
                  <Pressable style={styles.button} onPress={() => handleDelete(item.id)}>
                    <LinearGradient colors={['#ff416c', '#ff4b2b']} style={styles.buttonInner}>
                      <Text style={styles.buttonText}>Eliminar</Text>
                    </LinearGradient>
                  </Pressable>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
};

// --- Pantalla: Crear o Editar Producto ---
export const GestionarProducto = ({ route, navigation }) => {
  const productoExistente = route.params?.producto;
  const [nombre, setNombre] = useState(productoExistente?.nombre || '');
  const [precio, setPrecio] = useState(productoExistente?.precio?.toString() || '');
  const [cantidad, setCantidad] = useState(productoExistente?.cantidad?.toString() || '');
  const [imagenUrl, setImagenUrl] = useState(productoExistente?.imagen_url || '');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!nombre || !precio || !cantidad) {
      Alert.alert("Campos incompletos", "Por favor, llena todos los campos requeridos.");
      return;
    }
    setLoading(true);
    const producto = {
      nombre,
      precio: parseFloat(precio),
      cantidad: parseInt(cantidad),
      imagen_url: imagenUrl,
    };

    const resultado = productoExistente
      ? await api.actualizarProducto(productoExistente.id, producto)
      : await api.crearProducto(producto);

    setLoading(false);
    if (resultado.success) {
      Alert.alert("Éxito", `Producto ${productoExistente ? 'actualizado' : 'creado'} correctamente.`);
      navigation.goBack();
    } else {
      Alert.alert("Error", resultado.error);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={[styles.contentContainer, styles.formContainer]}>
        <Text style={styles.header}>{productoExistente ? "Editar Producto" : "Nuevo Producto"}</Text>
        <TextInput placeholder="Nombre del Producto" style={styles.input} value={nombre} onChangeText={setNombre} placeholderTextColor="#888" />
        <TextInput placeholder="Precio" style={styles.input} value={precio} onChangeText={setPrecio} placeholderTextColor="#888" keyboardType="numeric" />
        <TextInput placeholder="Cantidad en Stock" style={styles.input} value={cantidad} onChangeText={setCantidad} placeholderTextColor="#888" keyboardType="numeric" />
        <TextInput placeholder="URL de la Imagen" style={styles.input} value={imagenUrl} onChangeText={setImagenUrl} placeholderTextColor="#888" />
        
        <Pressable style={styles.button} onPress={handleSubmit} disabled={loading}>
            <LinearGradient colors={['#8A2BE2', '#4B0082']} style={styles.buttonInner}>
              {loading ? <ActivityIndicator color="white" /> : <Text style={styles.buttonText}>Guardar Cambios</Text>}
            </LinearGradient>
        </Pressable>
      </ScrollView>
    </View>
  );
};