import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Card, Slider, Text } from 'react-native-paper';
import { useSelector } from 'react-redux';

const EffectsScreen = () => {
  const { effects } = useSelector((state) => state.audio);

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineMedium" style={styles.title}>
            Effects
          </Text>

          <Text variant="titleSmall" style={styles.label}>
            Reverb: {Math.round(effects.reverb * 100)}%
          </Text>
          <Slider
            style={styles.slider}
            value={effects.reverb}
            minimumValue={0}
            maximumValue={1}
          />

          <Text variant="titleSmall" style={styles.label}>
            Delay: {Math.round(effects.delay * 100)}%
          </Text>
          <Slider
            style={styles.slider}
            value={effects.delay}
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
    marginTop: 12,
  },
  slider: {
    height: 40,
  },
});

export default EffectsScreen;
