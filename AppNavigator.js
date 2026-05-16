import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DashboardScreen from '../screens/DashboardScreen';
import PredictionScreen from '../screens/PredictionScreen';
import ActionsScreen from '../screens/ActionsScreen';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Dashboard" component={DashboardScreen} />
        <Tab.Screen name="Predictions" component={PredictionScreen} />
        <Tab.Screen name="Actions" component={ActionsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}