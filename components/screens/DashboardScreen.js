import { View, Text, ScrollView, StyleSheet } from 'react-native';
import MetricGauge from '../components/MetricGauge';

export default function DashboardScreen() {
  return (
    <ScrollView style={styles.bg}>
      <Text style={styles.title}>🌿 Aura Dashboard</Text>
      <View style={styles.row}>
        <MetricGauge label="Temperature" value="28.4" unit="°C" color="#ff6b35" />
        <MetricGauge label="Humidity" value="67" unit="%" color="#4fc3f7" />
        <MetricGauge label="Soil Moisture" value="43" unit="%" color="#81c784" />
        <MetricGauge label="Water Saved" value="12.3" unit="L" color="#aed581" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#071a07' },
  title: { color: '#c8e6c9', fontSize: 22, fontWeight: 'bold', margin: 20 },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
});