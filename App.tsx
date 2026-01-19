import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import CalculatorScreen from './src/screens/CalculatorScreen';

const App = () => {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <CalculatorScreen />
    </SafeAreaProvider>
  );
};

export default App;