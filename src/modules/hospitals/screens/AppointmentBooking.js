import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

const WomenScreen = () => {
  return (
    <SafeAreaView
      style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
    >
      <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#009925' }}>
        AppointmentBooking
      </Text>
      <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#009925' }}>
        Work in Progress....
      </Text>
    </SafeAreaView>
  );
};

export default WomenScreen;

const styles = StyleSheet.create({});
