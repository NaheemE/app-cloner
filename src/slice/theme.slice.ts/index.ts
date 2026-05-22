import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Appearance } from 'react-native';

export type ThemeType = 'light' | 'dark' | 'system';

interface ThemeState {
  isDarkMode: boolean;
  userSelectedTheme: ThemeType;
}

const initialState: ThemeState = {
  isDarkMode: false,
  userSelectedTheme: 'system',
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setUserTheme: (state, action: PayloadAction<ThemeType>) => {
      state.userSelectedTheme = action.payload;
      const colorScheme = Appearance.getColorScheme() as any;
      if (action.payload === 'system') {
        state.isDarkMode = colorScheme === 'dark';
        return;
      }
      state.isDarkMode = action.payload === 'dark';
    },

    setSystemTheme: (state, action: PayloadAction<ThemeType>) => {
      if (state.userSelectedTheme === 'system') {
        state.isDarkMode = action.payload === 'dark';
      } else {
        state.isDarkMode = state.userSelectedTheme === 'dark';
      }
    },
  },
});

export const { setUserTheme, setSystemTheme } = themeSlice.actions;

export default themeSlice.reducer;
