import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ActiveArticleState {
  article: any;
}

const initialState: ActiveArticleState = {
  article: null,
};

const activeArticleSlice = createSlice({
  name: 'activeArticle',
  initialState,
  reducers: {
    setActiveArticle: (state, action: PayloadAction<any>) => {
      state.article = action.payload;
    },
    clearActiveArticle: (state) => {
      state.article = null;
    },
  },
});

export const { setActiveArticle, clearActiveArticle } = activeArticleSlice.actions;
export default activeArticleSlice.reducer;
