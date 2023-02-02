import {configureStore, getDefaultMiddleware} from '@reduxjs/toolkit';
import {setupListeners} from '@reduxjs/toolkit/dist/query';
import {postApi} from '../Services/index';
import reducer from './Reducer';
export const store = configureStore({
  reducer: {
    [postApi.reducerPath]: postApi.reducer,
    reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(postApi.middleware),
});
setupListeners(store.dispatch);
