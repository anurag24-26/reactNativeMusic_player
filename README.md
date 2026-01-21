# JioSaavn Music Player (React Native)

## Tech
- Expo + TypeScript
- React Navigation v6
- Zustand
- Expo AV
- JioSaavn Public API

## Features
- Song search (real API)
- Global synced player state
- Mini Player
- Background playback supported via Expo AV

## Setup
npm install
npx expo start

## Architecture
- src/api: API layer
- src/store: global state (player + queue)
- src/screens: Home, Player
- src/components: MiniPlayer

## Trade-offs
- AsyncStorage instead of MMKV (Expo compatibility)
- Basic UI, focus on architecture

## Next Improvements
- Queue management
- Shuffle / repeat
- Offline downloads
- Figma-perfect UI