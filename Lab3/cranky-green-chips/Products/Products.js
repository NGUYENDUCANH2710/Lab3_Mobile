import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Image, StyleSheet, Button } from 'react-native';

const ProductList = () => {
  const [data, setData] = useState([]);
  const filePath = 'https://dummyjson.com/products/';

  useEffect(() => {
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
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.row}>
        <Image source={{ uri: item.thumbnail }} style={styles.image} />
        <View style={styles.info}>
          <Text style={styles.title}>Title: {item.title}</Text>
          <Text>Description: {item.description}</Text>
          <Text>Price: ${item.price}</Text>
          <Text style={styles.discount}>Discount: {item.discountPercentage} off</Text>
          <Text>Rating: {item.rating}</Text>
          <Text>Stock: {item.stock}</Text>
          <Text>Brand: {item.brand}</Text>
          <Text>Category: {item.category}</Text>
          <View style={styles.buttonRow}>
            <Button title="DETAIL" onPress={() => {}} />
            <Button title="ADD" onPress={() => {}} />
            <Button title="DELETE" onPress={() => {}} />
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Product list</Text>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 10, color: '#888' },
  card: { marginBottom: 15, padding: 15, backgroundColor: '#f9f9f9', borderRadius: 8 },
  row: { flexDirection: 'row' },
  image: { width: 100, height: 100, marginRight: 10, resizeMode: 'contain' },
  info: { flex: 1 },
  title: { fontWeight: 'bold', fontSize: 16 },
  discount: { color: 'green' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }
});

export default ProductList;