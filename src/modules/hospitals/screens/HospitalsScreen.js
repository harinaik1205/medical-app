import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

const HospitalsScreen = () => {
  console.log('HospitalsScreen');
  return (
    <SafeAreaView
      style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
    >
      <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#009925' }}>
        Shows List of Hospitals
      </Text>
      <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#009925' }}>
        Completed 90% of UI work...
      </Text>
    </SafeAreaView>
  );
};

export default HospitalsScreen;

const styles = StyleSheet.create({});
