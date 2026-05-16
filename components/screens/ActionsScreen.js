import { useState, useEffect } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { fetchActions } from '../services/api';

export default function ActionsScreen() {
  const [actions, setActions] = useState([]);

  useEffect(() => {
    fetchActions().then(setActions).catch(() => {});
  }, []);

  // actions expected format: [{action: "pre_soak_soil", reason: "Heat spike in 2h", status: "ACTIVE"}]

  return (
    <ScrollView style={{ backgroundColor: '#071a07' }}>
      <Text style={styles.title}>⚡ Automated Actions</Text>
      {actions.map((item, i) => (
        <View key={i} style={styles.card}>
          <Text style={styles.action}>{item.action}</Text>
          <Text style={styles.reason}>{item.reason}</Text>
          <Text style={[styles.status, { color: item.status === 'ACTIVE' ? '#81c784' : '#ff6b35' }]}>
            ● {item.status}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: { color: '#c8e6c9', fontSize: 22, fontWeight: 'bold', margin: 20 },
  card: { backgroundColor: '#0f1f0f', borderRadius: 16, margin: 10, padding: 16 },
  action: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  reason: { color: '#aaa', marginTop: 4 },
  status: { marginTop: 8, fontWeight: 'bold' },
});