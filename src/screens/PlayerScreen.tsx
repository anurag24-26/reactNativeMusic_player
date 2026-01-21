import { View, Text, Button } from 'react-native';
import { usePlayerStore } from '../store/playerStore';
import { Audio } from 'expo-av';
import { useEffect, useRef } from 'react';

export default function PlayerScreen() {
  const song = usePlayerStore(s => s.current);
  const sound = useRef<Audio.Sound | null>(null);

  useEffect(() => {
    if (!song) return;
    (async () => {
      if (sound.current) await sound.current.unloadAsync();
      const url = song.downloadUrl[song.downloadUrl.length - 1].link;
      const { sound: s } = await Audio.Sound.createAsync(
        { uri: url },
        { shouldPlay: true }
      );
      sound.current = s;
    })();
  }, [song]);

  if (!song) return <Text>No song</Text>;

  return (
    <View style={{ padding: 16 }}>
      <Text>{song.name}</Text>
      <Button title="Play / Pause" onPress={async () => {
        if (!sound.current) return;
        const status = await sound.current.getStatusAsync();
        status.isPlaying ? sound.current.pauseAsync() : sound.current.playAsync();
      }} />
    </View>
  );
}