import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Slider, Text } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { setMasterVolume } from '../redux/slices/audioSlice';

const MixerScreen = () => {
  const dispatch = useDispatch();
  const { masterVolume } = useSelector((state) => state.audio);

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineMedium" style={styles.title}>
            Master Mixer
          </Text>

          <Text variant="titleSmall" style={styles.label}>
            Master Volume: {Math.round(masterVolume * 100)}%
          </Text>
          <Slider
            style={styles.slider}
            value={masterVolume}
            onValueChange={(value) => dispatch(setMasterVolume(value))}
            minimumValue={0}
            maximumValue={1}
          />
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    padding: 10,
  },
  card: {
    backgroundColor: '#2d2d2d',
    marginVertical: 8,
  },
  title: {
    color: '#fff',
    marginBottom: 16,
  },
  label: {
    color: '#ccc',
    marginBottom: 8,
  },
  slider: {
    height: 40,
  },
});

export default MixerScreen;
