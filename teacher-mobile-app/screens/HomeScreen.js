import React from 'react';
import { View, Text, Button } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, padding: 24, justifyContent: 'center' }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Teacher Dashboard</Text>
      <Button title="Take Attendance" onPress={() => navigation.navigate('Attendance')} />
      <View style={{ height: 12 }} />
      <Button title="Create Daily Report" onPress={() => navigation.navigate('Report')} />
    </View>
  );
}
