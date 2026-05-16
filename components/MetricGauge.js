import { View, Text, StyleSheet } from 'react-native';

export default function MetricGauge({ label, value, unit, color }) {
  return (
    <View style={[styles.card, { borderColor: color }]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { color }]}>{value}<Text style={styles.unit}> {unit}</Text></Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 2,
    borderRadius: 16,
    padding: 20,
    margin: 10,
    width: '42%',
    alignItems: 'center',
    backgroundColor: '#0f1f0f',
  },
  label: { color: '#aaa', fontSize: 13, marginBottom: 6 },
  value: { fontSize: 32, fontWeight: 'bold' },
  unit: { fontSize: 14, color: '#aaa' },
});