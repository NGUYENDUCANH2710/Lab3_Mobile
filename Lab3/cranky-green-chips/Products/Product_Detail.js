import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Card, Button } from 'react-native-paper';

const Product_Detail = () => {
  const [data, setData] = useState({});
  const filePath = 'https://dummyjson.com/products/2';

  useEffect(() => {
    fetch(filePath)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((d) => {
        setData(d);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
      });
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Product Detail</Text>
      {data.title ? (
        <Card style={styles.card}>
          <Card.Cover source={{ uri: data.thumbnail }} style={styles.cover} />
          <Card.Content>
            <Text style={styles.title}>Title: {data.title}</Text>
            <Text>Description: {data.description}</Text>
            <Text>Price: ${data.price}</Text>
            <Text>Discount: {data.discountPercentage}%</Text>
            <Text>Rating: {data.rating} stars</Text>
            <Text>Stock: {data.stock} units</Text>
            <Text>Brand: {data.brand}</Text>
            <Text>Category: {data.category}</Text>
          </Card.Content>
          <Card.Actions style={styles.actions}>
            <Button mode="contained" onPress={() => {}} style={styles.button}>Delete</Button>
            <Button mode="contained" onPress={() => {}} style={styles.button}>Cancel</Button>
          </Card.Actions>
        </Card>
      ) : null}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fff' },
  header: { fontSize: 20, marginBottom: 15 },
  card: { backgroundColor: '#f5f5f5' },
  cover: { backgroundColor: '#000' },
  title: { fontSize: 24, fontWeight: 'bold', marginTop: 10, marginBottom: 5 },
  actions: { justifyContent: 'flex-end', marginTop: 10 },
  button: { marginLeft: 10, borderRadius: 20, backgroundColor: '#6200ea' }
});

export default Product_Detail;