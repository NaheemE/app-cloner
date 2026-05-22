import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { InterviewBlockType } from '@src/types/page';
import { fetchInterviews } from '@src/services/interviewsService';
import { InterviewListType } from '@src/types/interviews';
import { useAppSelector } from '@src/slice/store';
import { NavigationProp } from '@src/types/common';
import { Routes } from '@src/route';

export const useInterviewBlock = ({ block }: { block: InterviewBlockType }) => {
  const [highlight, setHighlight] = useState<InterviewListType>({} as InterviewListType);
  const [interviews, setInterviews] = useState<InterviewListType[]>([]);
  const navigation = useNavigation<NavigationProp>();
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const fetch = async () => {
    const interviewsData = await fetchInterviews({ limit: block?.limit, lang: selectedLanguage });
    if (interviewsData && interviewsData.length > 0) {
      setHighlight(interviewsData[0]);
      setInterviews(interviewsData.slice(1));
    }
  };

  useEffect(() => {
    fetch();
  }, []);

  const onHighlightPress = () =>
    navigation.push(Routes.DetailsPage, { slug: highlight.slug, interview: true });

  const onTitlePress = () => navigation.navigate(Routes.NewsListSection, { title: 'Interviews' });

  return {
    highlight,
    interviews,
    navigation, // exported for renderCard usage
    onHighlightPress,
    onTitlePress,
  };
};
