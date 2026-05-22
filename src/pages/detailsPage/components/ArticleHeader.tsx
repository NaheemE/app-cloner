import { View, Text, TouchableOpacity } from 'react-native';
import { s } from '@src/utils/scale';
import { Routes } from '@src/route';
import TitleTag from '@src/components/TitleTag';
import { useStyles } from '../useStyles';
import { useAppSelector } from '@src/slice';
import { useTranslation } from 'react-i18next';

interface ArticleHeaderProps {
  article: any;
  quotes: any;
  navigation: any;
  titleText: (text: string) => string;
  fromArticles?: boolean;
  isPodcast?: boolean;
  interview?: boolean;
}

export const ArticleHeader = ({
  article,
  quotes,
  navigation,
  titleText,
  fromArticles,
  isPodcast,
  interview,
}: ArticleHeaderProps) => {
  const styles = useStyles();

  const { title, categoryId, subCategoryId } = article || {};
  const { selectedLanguage } = useAppSelector((state) => state.language);
  const { t } = useTranslation();

  return (
    <>
      <View style={styles.categoryContainer}>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate(
              quotes || article?.interviewee ? Routes.SubCategory : Routes.Category,
              {
                slug: categoryId?.slug ? categoryId?.slug : quotes?.categoryId?.slug,
                title: article?.interviewee
                  ? 'Interview'
                  : article?.categoryId?.name?.[selectedLanguage]
                  ? article?.categoryId?.name?.[selectedLanguage]
                  : isPodcast
                  ? 'Podcast'
                  : 'Articles',
              },
            )
          }
          style={{ width: fromArticles ? s(85) : undefined, justifyContent: 'center' }}
        >
          <Text style={styles.categoryText}>
            {article?.interviewee
              ? 'Interview'
              : article?.categoryId?.name?.[selectedLanguage]
              ? article?.categoryId?.name?.[selectedLanguage]
              : isPodcast
              ? 'Podcast'
              : quotes?.title
              ? 'Articles'
              : null}
          </Text>
        </TouchableOpacity>
        <View style={styles.verticalLine} />
        {quotes || article?.interviewee ? (
          <View style={styles.subCategoryTextContainer}>
            <Text style={styles.subCategoryText}>{quotes?.author || article?.interviewee}</Text>
          </View>
        ) : (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate(Routes.SubCategory, {
                slug: subCategoryId?.slug,
                title: subCategoryId?.name?.[selectedLanguage],
              })
            }
            style={{ width: '83%', justifyContent: 'center' }}
          >
            <Text style={styles.subCategoryText}>{subCategoryId?.name?.[selectedLanguage]}</Text>
          </TouchableOpacity>
        )}
      </View>
      {/* {article?.kickerText && (
        <View style={[styles.kickerContainer, { borderColor: isDarkMode ? '#fff' : '#000' }]}>
          <Text
            style={{
              color: isDarkMode ? '#fff' : 'black',
              fontSize: s(12),
              fontFamily: 'Anek-Medium',
            }}
          >
            {article?.kickerText}
          </Text>
        </View>
      )} */}
      <Text style={styles.title}>
        {article?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
        {article?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
        {fromArticles ? titleText(quotes?.title || '') : titleText(title)}
      </Text>
    </>
  );
};
