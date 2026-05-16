import axios from 'axios';

// Replace with Bhoomi's actual IP when running locally
const BASE_URL = 'http://192.168.X.X:8000';

export const fetchLatestSensorData = async () => {
  const res = await axios.get(`${BASE_URL}/sensor/latest`);
  return res.data;
};

export const fetchPredictions = async () => {
  const res = await axios.get(`${BASE_URL}/predict`);
  return res.data;
};

export const fetchActions = async () => {
  const res = await axios.get(`${BASE_URL}/actions`);
  return res.data;
};