import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import ContactItem from '../components/ContactItem';

export default function ContactsScreen() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const addContact = () => {
    if (name && phone) {
      setContacts([...contacts, { id: Date.now().toString(), name, phone }]);
      setName(''); setPhone('');
    }
  };

  const removeContact = (id) => {
    setContacts(contacts.filter(c => c.id !== id));
  };

  return (
    <View style={styles.container}>
      <TextInput placeholder="Name" style={styles.input} value={name} onChangeText={setName}/>
      <TextInput placeholder="Phone" style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad"/>
      <TouchableOpacity style={styles.addButton} onPress={addContact}>
        <Text>Add Contact</Text>
      </TouchableOpacity>

      <FlatList
        data={contacts}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <ContactItem contact={item} onRemove={removeContact}/>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20 },
  input: { borderWidth:1, borderColor:'#ccc', padding:10, marginBottom:10, borderRadius:5 },
  addButton: { backgroundColor:'#ff3399', padding:10, alignItems:'center', marginBottom:20, borderRadius:5 },
});
