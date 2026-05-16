import { VictoryLine, VictoryChart, VictoryAxis, VictoryTheme } from 'victory-native';
import { View, Text, StyleSheet } from 'react-native';

export default function PredictionChart({ data, label, color }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <VictoryChart theme={VictoryTheme.material} height={220}>
        <VictoryAxis style={{ axis: { stroke: '#555' }, tickLabels: { fill: '#aaa', fontSize: 10 } }} />
        <VictoryAxis dependentAxis style={{ axis: { stroke: '#555' }, tickLabels: { fill: '#aaa', fontSize: 10 } }} />
        <VictoryLine data={data} style={{ data: { stroke: color, strokeWidth: 2 } }} />
      </VictoryChart>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#0f1f0f', borderRadius: 16, margin: 10 },
  label: { color: '#c8e6c9', fontSize: 16, fontWeight: 'bold', padding: 12 },
});