import {NavigationContainer} from '@react-navigation/native';
import React, {useEffect} from 'react';
import TopNavigation from './Components/Navigation/TopNavigation';
import RNBootSplash from 'react-native-bootsplash';
import {store} from './Components/Store/Store';
import {Provider} from 'react-redux';
const App = () => {
  useEffect(() => {
    RNBootSplash.hide({fade: true, duration: 200});
    console.log('Bootsplash has been hidden successfully');
  }, []);
  return (
    <NavigationContainer >
      <Provider store={store}>
      <TopNavigation />
      </Provider>
    </NavigationContainer>
  );
};
export default App;
