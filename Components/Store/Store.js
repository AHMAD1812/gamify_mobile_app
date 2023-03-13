import {
  configureStore,
  createStore,
  getDefaultMiddleware,
} from '@reduxjs/toolkit';
import {setupListeners} from '@reduxjs/toolkit/dist/query';
import {persistReducer, persistStore} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {postApi} from '../Services/index';
import reducer from './Reducer';
export const Store = configureStore({
  reducer: {
    [postApi.reducerPath]: postApi.reducer,
    reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(postApi.middleware),
});
// const persistConfig = {
//   key: 'root',
//   storage: AsyncStorage,
// };
setupListeners(Store.dispatch);
// const persistedReducer = persistReducer(persistConfig, reducer);
// export const store = createStore(Store);
// export const persistor = persistStore(store);
