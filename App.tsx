import React, { useState, useEffect } from 'react';
import { Platform, StyleSheet, View, Text, AppState } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

const App = () => {
  const [appState, setAppState] = useState(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      setAppState(nextAppState);
    });
    return () => subscription.remove();
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.header}>
          {Platform.select({
            ios: 'Hello from iOS!',
            android: 'Hello from Android!',
            default: 'Hello from another platform!',
          })}
        </Text>
        <Text style={styles.platformText}>
          Current platform: {Platform.OS}
        </Text>
        <Text style={styles.appStateText}>
          App state: {appState}
        </Text>
        {/* Insert your platform-specific component here */}
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Platform.select({
      ios: '#e0f7fa',
      android: '#e8f5e9',
      default: '#f0f0f0',
    }),
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    fontFamily: Platform.select({
      ios: 'SF Pro',
      android: 'Roboto',
      default: 'System',
    }),
    
  },
  platformText: {
    fontSize: 16,
    marginBottom: 8,
  },
  appStateText: {
    fontSize: 14,
    color: '#666',
  },
});

export default App;