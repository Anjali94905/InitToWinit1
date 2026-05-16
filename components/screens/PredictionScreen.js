import { useState, useEffect } from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import PredictionChart from '../components/PredictionChart';
import { fetchPredictions } from '../services/api';

export default function PredictionScreen() {
  const [predictions, setPredictions] = useState([]);

  useEffect(() => {
    fetchPredictions().then(data => setPredictions(data)).catch(() => {});
  }, []);

  // predictions expected format: [{x: "12:00", y: 29.3}, {x: "13:00", y: 31.1}, ...]

  return (
    <ScrollView style={{ backgroundColor: '#071a07' }}>
      <Text style={styles.title}>🔮 6-Hour Forecast</Text>
      <PredictionChart data={predictions} label="Predicted Temperature (°C)" color="#ff6b35" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: { color: '#c8e6c9', fontSize: 22, fontWeight: 'bold', margin: 20 },
});