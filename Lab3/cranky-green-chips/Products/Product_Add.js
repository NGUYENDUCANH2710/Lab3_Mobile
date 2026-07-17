import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, ScrollView, StyleSheet } from 'react-native';

const Product_Add = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [discountPercentage, setDiscountPercentage] = useState('');
  const [rating, setRating] = useState('');
  const [stock, setStock] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  const [images, setImages] = useState('');

  const handleSubmit = () => {
    fetch('https://dummyjson.com/products/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: title,
        description: description,
        price: price,
        discountPercentage: discountPercentage,
        rating: rating,
        stock: stock,
        brand: brand,
        category: category,
        images: images,
      }),
    })
      .then((res) => res.json())
      .then(console.log);
    Alert.alert("Add sucessfull");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Add a Product</Text>
      
      <Text style={styles.label}>Title</Text>
      <TextInput placeholder="Enter title" onChangeText={setTitle} style={styles.input} />
      
      <Text style={styles.label}>Description</Text>
      <TextInput placeholder="Enter description" onChangeText={setDescription} style={styles.input} />
      
      <Text style={styles.label}>Price</Text>
      <TextInput placeholder="Enter price" onChangeText={setPrice} style={styles.input} />
      
      <Text style={styles.label}>Discount Percentage</Text>
      <TextInput placeholder="Enter discount percentage" onChangeText={setDiscountPercentage} style={styles.input} />
      
      <Text style={styles.label}>Rating</Text>
      <TextInput placeholder="Enter rating" onChangeText={setRating} style={styles.input} />
      
      <Text style={styles.label}>Stock</Text>
      <TextInput placeholder="Enter stock" onChangeText={setStock} style={styles.input} />
      
      <Text style={styles.label}>Brand</Text>
      <TextInput placeholder="Enter brand" onChangeText={setBrand} style={styles.input} />
      
      <Text style={styles.label}>Category</Text>
      <TextInput placeholder="Enter category" onChangeText={setCategory} style={styles.input} />
      
      <Text style={styles.label}>Images</Text>
      <TextInput placeholder="Enter images URL(s)" onChangeText={setImages} style={styles.input} />

      <View style={styles.buttonContainer}>
        <Button title="SUBMIT" onPress={handleSubmit} color="#2196F3" />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  header: { fontSize: 22, fontWeight: 'bold', color: 'blue', marginBottom: 20 },
  label: { fontWeight: 'bold', marginTop: 10 },
  input: { borderBottomWidth: 1, borderColor: '#ccc', marginBottom: 10, paddingVertical: 5 },
  buttonContainer: { marginTop: 20, marginBottom: 40 }
});

export default Product_Add;