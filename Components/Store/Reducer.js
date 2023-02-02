import {createSlice} from '@reduxjs/toolkit';
const AuthSlice = createSlice({
  name: 'Auth',
  initialState: {
    token: '',
    user: [],
  },
  reducers: {
    getUser: (state, action) => {},
  },
});

export const {getUser} = AuthSlice.actions;
export default AuthSlice.reducer;
