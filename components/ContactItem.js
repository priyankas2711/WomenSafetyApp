import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ContactItem({ contact, onRemove }) {
  return (
    <View style={styles.container}>
      <Text>{contact.name} - {contact.phone}</Text>
      <TouchableOpacity onPress={() => onRemove(contact.id)}>
        <Text style={{ color:'red' }}>Remove</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection:'row', justifyContent:'space-between', padding:10, borderBottomWidth:1, borderColor:'#eee' },
});
