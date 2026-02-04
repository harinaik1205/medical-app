import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

const DoctorsList = ({ route }) => {
  const hospitalId = route?.params?.hospitalId;
  const category = route?.params?.category;

  return (
    <SafeAreaView
      style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
    >
      <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#009925' }}>
        {route?.params?.category?.name} Doctors
      </Text>
      <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#009925' }}>
        Work in Progress....
      </Text>
    </SafeAreaView>
  );
};

export default DoctorsList;

const styles = StyleSheet.create({});
