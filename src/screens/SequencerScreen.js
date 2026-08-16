import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, Card, Text } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { setIsPlaying } from '../redux/slices/beatSlice';

const SequencerScreen = () => {
  const dispatch = useDispatch();
  const { currentBeat, isPlaying } = useSelector((state) => state.beats);

  const handlePlayPause = () => {
    dispatch(setIsPlaying(!isPlaying));
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineMedium" style={styles.title}>
            {currentBeat.name}
          </Text>
          <Text variant="labelLarge" style={styles.bpm}>{currentBeat.bpm} BPM</Text>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Drum Pads
          </Text>
          <View style={styles.padsGrid}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((pad) => (
              <Button
                key={pad}
                mode="contained"
                style={styles.pad}
              >
                Pad {pad}
              </Button>
            ))}
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Button
            mode="contained"
            onPress={handlePlayPause}
            style={styles.playButton}
          >
            {isPlaying ? '⏸ PAUSE' : '▶ PLAY'}
          </Button>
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
    marginBottom: 8,
  },
  bpm: {
    color: '#FF6B6B',
  },
  sectionTitle: {
    color: '#fff',
    marginBottom: 12,
  },
  padsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  pad: {
    width: '48%',
    marginVertical: 6,
    backgroundColor: '#FF6B6B',
  },
  playButton: {
    height: 60,
    justifyContent: 'center',
    backgroundColor: '#51CF66',
  },
});

export default SequencerScreen;
