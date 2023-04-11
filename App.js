import {NavigationContainer} from '@react-navigation/native';
import React, {useEffect} from 'react';
import TopNavigation from './Components/Navigation/TopNavigation';
import RNBootSplash from 'react-native-bootsplash';
import {PersistGate} from 'redux-persist/integration/react';
import {Store} from './Components/Store/Store';
import {Provider} from 'react-redux';
import {LogBox} from 'react-native';
import persistStore from 'redux-persist/es/persistStore';
let persistor = persistStore(Store);
const App = () => {
  useEffect(() => {
    LogBox.ignoreAllLogs();
    RNBootSplash.hide({fade: true, duration: 200});
  }, []);
  return (
    <NavigationContainer>
      <Provider store={Store}>
        <PersistGate persistor={persistor}>
          <TopNavigation />
        </PersistGate>
      </Provider>
    </NavigationContainer>
  );
};
export default App;
