import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';
import { Card } from 'react-native-paper';

const Product_Search = () => {
  const [data, setData] = useState([]);
  const [value, setValue] = useState('');

  const searchProduct = () => {
    if (value != '') {
      let filePath = 'https://dummyjson.com/products/search?q=' + value;
      fetch(filePath)
        .then((response) => {
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          return response.json();
        })
        .then((d) => {
          setData(d.products);
        })
        .catch((error) => {
          console.error('Error fetching data:', error);
        });
    }
  };

  const renderItem = ({ item }) => (
    <Card style={styles.card}>
      <Card.Cover source={{ uri: item.thumbnail }} style={styles.cover} />
      <Card.Content>
        <Text style={styles.title}>Title: {item.title}</Text>
        <Text>Description: {item.description}</Text>
        <Text>Price: ${item.price}</Text>
        <Text>Discount: {item.discountPercentage}%</Text>
        <Text>Rating: {item.rating} stars</Text>
        <Text>Stock: {item.stock} units</Text>
        <Text>Brand: {item.brand}</Text>
        <Text>Category: {item.category}</Text>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Search Products</Text>
      <TextInput 
        placeholder="Enter product name (e.g., iphone)" 
        value={value}
        onChangeText={setValue} 
        style={styles.input} 
      />
      <Button title="SEARCH" onPress={searchProduct} color="#2196F3" />
      
      <Text style={styles.subHeader}>Product Detail</Text>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fff' },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10, borderRadius: 5 },
  subHeader: { fontSize: 18, marginTop: 20, marginBottom: 10 },
  card: { marginBottom: 20, backgroundColor: '#f5f5f5' },
  cover: { backgroundColor: '#000' },
  title: { fontWeight: 'bold', fontSize: 20, marginTop: 10, marginBottom: 5 }
});

export default Product_Search;