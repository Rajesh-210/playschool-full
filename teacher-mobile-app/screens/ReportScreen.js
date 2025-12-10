import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';

const API_BASE = 'http://10.0.2.2:3000/api';

export default function ReportScreen() {
  const [studentId, setStudentId] = useState('');
  const [mood, setMood] = useState('happy');
  const [notes, setNotes] = useState('');

  const submit = async () => {
    if (!studentId) return;
    const res = await fetch(API_BASE + '/reports', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentId, mood, notes, photos: [] }),
    });
    if (res.ok) Alert.alert('Success', 'Report submitted');
    else Alert.alert('Error', 'Failed to submit');
  };

  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 20, marginBottom: 12 }}>Daily Report</Text>
      <TextInput
        value={studentId}
        onChangeText={setStudentId}
        placeholder="Student ID"
        style={{ borderWidth: 1, padding: 8, marginBottom: 12 }}
      />
      <TextInput
        value={mood}
        onChangeText={setMood}
        placeholder="Mood (happy / sad / tired)"
        style={{ borderWidth: 1, padding: 8, marginBottom: 12 }}
      />
      <TextInput
        value={notes}
        onChangeText={setNotes}
        placeholder="Notes"
        multiline
        style={{ borderWidth: 1, padding: 8, marginBottom: 12, height: 80 }}
      />
      <Button title="Submit" onPress={submit} />
    </View>
  );
}
