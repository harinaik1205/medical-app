// src/screens/HospitalsScreen.js
import { useNavigation } from '@react-navigation/native';
import { useEffect } from 'react';

export default function HospitalsScreen() {
  const navigation = useNavigation();

  useEffect(() => {
    navigation.navigate('HospitalsMain');
  });
  return null;
}
