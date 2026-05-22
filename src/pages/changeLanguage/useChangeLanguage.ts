import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@src/slice/store';
import { setIsLanguageSelected, setLanguage } from '@src/slice/language.slice.ts';
import { resetToHome, navigate } from '@src/navigation/main';
import { Routes } from '@src/route';
import { LANGUAGES } from '@src/constants/languages.ts';

export const useChangeLanguage = () => {
  const dispatch = useAppDispatch();
  const selectedLanguage = useAppSelector((state) => state.language.selectedLanguage);

  const [pendingLanguage, setPendingLanguage] = useState<string>(
    selectedLanguage ?? LANGUAGES[0]?.code,
  );

  const onContinue = () => {
    dispatch(setLanguage(pendingLanguage));
    dispatch(setIsLanguageSelected(true));
    navigate(Routes.GetStarted);
  };

  return {
    pendingLanguage,
    setPendingLanguage,
    onContinue,
  };
};
