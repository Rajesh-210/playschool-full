import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';

const API_BASE = 'http://10.0.2.2:3000/api';

export default function AttendanceScreen() {
  const [studentId, setStudentId] = useState('');

  const checkIn = async () => {
    if (!studentId) return;
    const res = await fetch(API_BASE + '/attendance/checkin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentId, method: 'mobile' }),
    });
    if (res.ok) Alert.alert('Success', 'Check-in recorded');
    else Alert.alert('Error', 'Failed to record');
  };

  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 20, marginBottom: 12 }}>Take Attendance</Text>
      <TextInput
        value={studentId}
        onChangeText={setStudentId}
        placeholder="Student ID"
        style={{ borderWidth: 1, padding: 8, marginBottom: 12 }}
      />
      <Button title="Check In" onPress={checkIn} />
    </View>
  );
}
