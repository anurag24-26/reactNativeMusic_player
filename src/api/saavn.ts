const BASE_URL = 'https://saavn.sumit.co';

export async function searchSongs(query: string) {
  const res = await fetch(`${BASE_URL}/api/search/songs?query=${query}`);
  const json = await res.json();
  return json.data.results;
}