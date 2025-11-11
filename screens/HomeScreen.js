import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Linking } from 'react-native';
import { Dimensions } from 'react-native';
import * as Location from 'expo-location';
import { Audio } from 'expo-av';
import MapView, { Marker } from 'react-native-maps';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const [coords, setCoords] = useState(null);
  const [sound, setSound] = useState();
  const [address, setAddress] = useState('');

  // Emergency contact
  const emergencyNumber = '+91XXXXXXXXXX'; // replace with your real WhatsApp number

  // Play alarm
  const playSound = async () => {
    try {
      const { sound } = await Audio.Sound.createAsync(require('../assets/alarm.mp3'));
      setSound(sound);
      await sound.playAsync();
    } catch (err) {
      console.log(err);
    }
  };

  // Stop alarm
  const stopSound = async () => {
    if (sound) {
      await sound.stopAsync();
      await sound.unloadAsync();
    }
  };

  // Get current location and reverse geocode
  const getLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission denied', 'Location permission is required!');
      return null;
    }

    const location = await Location.getCurrentPositionAsync({});
    setCoords(location.coords);

    const reverse = await Location.reverseGeocodeAsync(location.coords);
    if (reverse.length > 0) {
      const loc = reverse[0];
      const formatted = `${loc.name || ''}, ${loc.street || ''}, ${loc.city || ''}, ${loc.region || ''}`;
      setAddress(formatted);
      return { coords: location.coords, address: formatted };
    }
    return { coords: location.coords, address: '' };
  };

  // Send WhatsApp instantly
  const sendWhatsApp = async () => {
    const loc = await getLocation();
    if (!loc) return;

    const message = `🚨 *SOS ALERT!* 🚨\nI’m in danger! Please help me!\n📍 Location: ${loc.address}\n🔗 Google Maps: https://www.google.com/maps?q=${loc.coords.latitude},${loc.coords.longitude}`;
    const url = `whatsapp://send?phone=${emergencyNumber}&text=${encodeURIComponent(message)}`;

    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url); // Opens WhatsApp directly
    } else {
      Alert.alert('Error', 'WhatsApp is not installed on your device.');
    }
  };

  // Handle SOS button
  const handleSOS = async () => {
    playSound();
    sendWhatsApp();
    Alert.alert('SOS Activated', 'Opening WhatsApp to send your location...');
  };

  return (
    <View style={styles.container}>
      {/* Address Display */}
      <View style={styles.addressContainer}>
        <Text style={styles.addressText}>{address ? `📍 ${address}` : 'Fetching location...'}</Text>
      </View>

      {/* Map */}
      <MapView
        style={styles.map}
        region={{
          latitude: coords ? coords.latitude : 37.78825,
          longitude: coords ? coords.longitude : -122.4324,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        {coords && <Marker coordinate={coords} title="You are here" />}
      </MapView>

      {/* SOS Button */}
      <TouchableOpacity style={styles.sosButton} onPress={handleSOS}>
        <Text style={styles.sosText}>SOS</Text>
      </TouchableOpacity>

      {/* Stop Alarm */}
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.secondaryButton} onPress={stopSound}>
          <Text style={styles.secondaryText}>Stop Alarm</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  addressContainer: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    elevation: 3,
    zIndex: 10,
  },
  addressText: { fontSize: 14, color: '#333' },
  map: { flex: 1 },
  sosButton: {
    position: 'absolute',
    bottom: 120,
    alignSelf: 'center',
    backgroundColor: '#ff3399',
    width: 200,
    height: 200,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  sosText: { color: 'white', fontSize: 36, fontWeight: 'bold' },
  buttonRow: {
    position: 'absolute',
    bottom: 30,
    flexDirection: 'row',
    justifyContent: 'center',
    width: width,
    paddingHorizontal: 20,
  },
  secondaryButton: {
    backgroundColor: '#3399ff',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  secondaryText: { color: 'white', fontWeight: 'bold' },
});
