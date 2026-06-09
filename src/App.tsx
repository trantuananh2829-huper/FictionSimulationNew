import { useState, useEffect } from 'react';
import { useGameStore } from './state/gameStore';
import { useAudio } from './hooks/useAudio';
import HomeScreen from './components/screens/HomeScreen';
import WorldSelectScreen from './components/screens/WorldSelectScreen';
import CharacterSelectScreen from './components/screens/CharacterSelectScreen';
import CharacterCreateScreen from './components/screens/CharacterCreateScreen';
import StoryPointSelectScreen from './components/screens/StoryPointSelectScreen';
import StartingOptionsScreen from './components/screens/StartingOptionsScreen';
import PowerSelectScreen from './components/screens/PowerSelectScreen';
import StoryScreen from './components/screens/StoryScreen';
import SettingsScreen from './components/screens/SettingsScreen';

const SCREEN_COMPONENTS: Record<string, React.ComponentType> = {
  home: HomeScreen,
  'world-select': WorldSelectScreen,
  'character-select': CharacterSelectScreen,
  'character-create': CharacterCreateScreen,
  'story-point-select': StoryPointSelectScreen,
  'starting-options': StartingOptionsScreen,
  'power-select': PowerSelectScreen,
  story: StoryScreen,
  settings: SettingsScreen,
};

export default function App() {
  const screen = useGameStore((s) => s.screen);
  const [actualScreen, setActualScreen] = useState(screen);
  const [animating, setAnimating] = useState(false);

  // Start BGM at app level
  useAudio({ bgm: true });

  useEffect(() => {
    if (screen !== actualScreen) {
      setAnimating(true);
      const timer = setTimeout(() => {
        setActualScreen(screen);
        setAnimating(false);
      }, 200); // match half of fade-out for seamless transition
      return () => clearTimeout(timer);
    }
  }, [screen, actualScreen]);

  const ScreenComponent = SCREEN_COMPONENTS[actualScreen] ?? HomeScreen;

  return (
    <div className="min-h-screen bg-void-black">
      <div
        className={`transition-opacity duration-200 ease-out ${
          animating ? 'opacity-0' : 'opacity-100'
        }`}
        key={actualScreen}
      >
        <ScreenComponent />
      </div>
    </div>
  );
}
