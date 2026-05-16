import { useState, useEffect } from 'react';
import { fetchLatestSensorData } from '../services/api';

export default function DashboardScreen() {
  const [data, setData] = useState({ temperature: '--', humidity: '--', soil_moisture: '--', water_saved: '--' });

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const latest = await fetchLatestSensorData();
        setData(latest);
      } catch (e) {
        console.log('API not reachable yet');
      }
    }, 5000); // polls every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    // same JSX as before, but replace hardcoded values with data.temperature etc.
  );
}