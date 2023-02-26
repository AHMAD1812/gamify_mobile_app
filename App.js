import {NavigationContainer} from '@react-navigation/native';
import React, {useEffect} from 'react';
import TopNavigation from './Components/Navigation/TopNavigation';
import RNBootSplash from 'react-native-bootsplash';
import {store} from './Components/Store/Store';
import {Provider} from 'react-redux';
import {LogBox} from 'react-native';
const App = () => {
  useEffect(() => {
    LogBox.ignoreAllLogs();
    RNBootSplash.hide({fade: true, duration: 200});
  }, []);
  return (
    <NavigationContainer>
      <Provider store={store}>
        <TopNavigation />
      </Provider>
    </NavigationContainer>
  );
};
export default App;
