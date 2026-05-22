import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { fetchQuotes } from '@src/services/quotesService';
import { QuotesType } from '@src/types/quotes';
import { NavigationProp } from '@src/types/common';
import { useAppSelector } from '@src/slice/store';
import { ArticlesAndPeriodicalsBlockType } from '@src/types/page';

export const useArticlesAndPeriodicalsBlock = ({
  block,
}: {
  block: ArticlesAndPeriodicalsBlockType;
}) => {
  const [quotes, setQuotes] = useState<QuotesType[]>([]);
  const { selectedLanguage } = useAppSelector((state) => state.language);
  const navigation = useNavigation<NavigationProp>();

  const fetch = async () => {
    const data =
      (await fetchQuotes({
        limit: block?.limit,
        lang: selectedLanguage,
      })) || [];
    setQuotes(data);
  };

  useEffect(() => {
    fetch();
  }, []);

  return {
    quotes,
    navigation,
  };
};
