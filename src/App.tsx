/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { StorybookShell } from './components/StorybookShell';
import { GameProvider } from './state/GameContext';
import { AchievementsScreen } from './screens/AchievementsScreen';
import { CoinShopScreen } from './screens/CoinShopScreen';
import { DailyPuzzleScreen } from './screens/DailyPuzzleScreen';
import { GameOverScreen } from './screens/GameOverScreen';
import { GameplayScreen } from './screens/GameplayScreen';
import { GreatJobScreen } from './screens/GreatJobScreen';
import { HomeScreen, ScreenRoute } from './screens/HomeScreen';
import { InstructionsScreen } from './screens/InstructionsScreen';
import { SelectLevelScreen } from './screens/SelectLevelScreen';
import { SettingsScreen } from './screens/SettingsScreen';

function AppRouter() {
  const [route, setRoute] = useState<ScreenRoute>({ name: 'home' });
  const routeKey =
    route.name === 'gameplay'
      ? `gameplay-${route.levelId}-${route.dailyDay ?? ''}`
      : route.name;

  return (
    <StorybookShell>
      <div key={routeKey} className="flex flex-col flex-1 animate-screen-in">
        {route.name === 'home' && <HomeScreen navigate={setRoute} />}
        {route.name === 'select-level' && <SelectLevelScreen navigate={setRoute} />}
        {route.name === 'gameplay' && (
          <GameplayScreen
            levelId={route.levelId}
            dailyDay={route.dailyDay}
            navigate={setRoute}
          />
        )}
        {route.name === 'great-job' && <GreatJobScreen navigate={setRoute} />}
        {route.name === 'game-over' && <GameOverScreen navigate={setRoute} />}
        {route.name === 'instructions' && <InstructionsScreen navigate={setRoute} />}
        {route.name === 'settings' && <SettingsScreen navigate={setRoute} />}
        {route.name === 'daily' && <DailyPuzzleScreen navigate={setRoute} />}
        {route.name === 'achievements' && <AchievementsScreen navigate={setRoute} />}
        {route.name === 'shop' && (
          <CoinShopScreen navigate={setRoute} returnTo={route.returnTo} />
        )}
      </div>
    </StorybookShell>
  );
}

export default function App() {
  return (
    <GameProvider>
      <AppRouter />
    </GameProvider>
  );
}
