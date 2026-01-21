import { View, TextInput, FlatList, Text, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { searchSongs } from '../api/saavn';
import { usePlayerStore } from '../store/playerStore';

export default function HomeScreen({ navigation }: any) {
  const [q, setQ] = useState('');
  const [songs, setSongs] = useState<any[]>([]);
  const setSong = usePlayerStore(s => s.setSong);

  async function onSearch() {
    const res = await searchSongs(q);
    setSongs(res);
  }

  return (
    <View style={{ padding: 16 }}>
      <TextInput placeholder="Search songs" value={q} onChangeText={setQ} onSubmitEditing={onSearch} />
      <FlatList
        data={songs}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => { setSong(item); navigation.navigate('Player'); }}>
            <Text>{item.name}</Text>
            <Text>{item.primaryArtists}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}