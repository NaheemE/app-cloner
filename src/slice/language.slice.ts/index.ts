import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import i18n from 'i18next';

interface LanguageState {
  selectedLanguage: string;
  isLanguageSelected: boolean;
}

const initialState: LanguageState = {
  selectedLanguage: 'te',
  isLanguageSelected: false,
};

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<string>) => {
      i18n.changeLanguage(action.payload);
      state.selectedLanguage = action.payload;
    },
    setIsLanguageSelected: (state, action: PayloadAction<boolean>) => {
      state.isLanguageSelected = action.payload;
    },
  },
});

export const { setLanguage, setIsLanguageSelected } = languageSlice.actions;

export default languageSlice.reducer;
