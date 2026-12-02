/**
 * @format
 */

import { AppRegistry, StatusBar } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import { SafeAreaProvider } from 'react-native-safe-area-context';

function MainApp() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <App />
    </SafeAreaProvider>
  );
}

AppRegistry.registerComponent(appName, () => MainApp);
