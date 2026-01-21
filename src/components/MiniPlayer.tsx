import { View, Text, TouchableOpacity } from 'react-native';
import { usePlayerStore } from '../store/playerStore';
import { useNavigation } from '@react-navigation/native';

export function MiniPlayer() {
  const song = usePlayerStore(s => s.current);
  const navigation = useNavigation<any>();

  if (!song) return null;

  return (
    <TouchableOpacity onPress={() => navigation.navigate('Player')}>
      <View style={{ position: 'absolute', bottom: 0, width: '100%', padding: 12, backgroundColor: '#222' }}>
        <Text style={{ color: 'white' }}>{song.name}</Text>
      </View>
    </TouchableOpacity>
  );
}