import { View, Text, Image, Pressable } from 'react-native';
import ImageComponent from '@src/components/Image';
import { s } from '@src/utils/scale';
import { Routes } from '@src/route';
import Config from 'react-native-config';
import { useStyles } from '../useStyles';
import { formatDateToIndiaTimeZone } from '@src/utils';
import { useTranslation } from 'react-i18next';
import { imageUriSelector } from '@src/utils/imageUriSelector';
const placeholder = require('@src/assets/imgs/placeholderText.jpg');

interface ArticleAuthorProps {
  article: any;
  quotes: any;
  byline: any;
  publishedAt: string;
  video: any;
  navigation: any;
  selectedLanguage: string;
  isInterview?: boolean;
}

export const ArticleAuthor = ({
  article,
  quotes,
  byline,
  publishedAt,
  video,
  navigation,
  selectedLanguage,
  isInterview,
}: ArticleAuthorProps) => {
  const { t } = useTranslation();
  const styles = useStyles();

  const publishedTime = (_date: Date) => {
    const date = formatDateToIndiaTimeZone(_date).formattedDate;
    const time = formatDateToIndiaTimeZone(_date).formattedTime;

    return `${date}, ${time}`;
  };

  if (quotes) {
    return (
      <View style={styles.authorContainer}>
        <Image
          source={
            quotes?.byline?.image?.filename
              ? {
                  uri: `${Config.PUBLIC_IMG_STORE_URL}/${quotes?.byline?.image?.filename.replace(
                    '/media/',
                    '',
                  )}`,
                }
              : placeholder
          }
          style={styles.authorImage}
        />
        <View style={styles.authorInfo}>
          {quotes?.byline?.name ? (
            <Pressable
              onPress={() =>
                navigation.navigate(Routes.NewsByReporter, { slug: quotes?.byline?.slug })
              }
            >
              <Text style={styles.authorText}>{quotes?.byline?.name}</Text>
            </Pressable>
          ) : (
            <Text style={styles.authorText}>
              {quotes?.language === 'en' ? 'Web Desk' : 'వెబ్ డెస్క్'}
            </Text>
          )}
          <View style={styles.publishDateContainer}>
            <Text style={styles.publishedAt}>
              {t('PUBLISHED_ON')}
              {formatDateToIndiaTimeZone(quotes?.createdAt).formattedDate}
            </Text>
            <View style={styles.verticalLine} />
            <Text style={styles.publishedAt}>
              {quotes?.readTime ? quotes?.readTime : article?.readTime}
              {t('MIN_READ')}
            </Text>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.authorContainer}>
      {byline?.name ? (
        <Pressable
          onPress={() => navigation.navigate(Routes.NewsByReporter, { slug: byline?.slug })}
        >
          <ImageComponent
            source={{ uri: imageUriSelector(byline?.image) }}
            style={styles.authorImage}
            useDefaultAvatar={true}
          />
        </Pressable>
      ) : null}

      <View style={styles.authorInfo}>
        {byline?.name ? (
          <Pressable
            onPress={() => navigation.navigate(Routes.NewsByReporter, { slug: byline?.slug })}
          >
            <Text style={styles.authorText}>
              {byline?.name ? byline?.name : selectedLanguage === 'en' ? 'Web Desk' : 'వెబ్ డెస్క్'}
            </Text>
          </Pressable>
        ) : (
          <Text style={styles.authorText}>
            {article?.language === 'en'
              ? 'Web Desk'
              : byline?.name
              ? byline?.name
              : selectedLanguage === 'en'
              ? 'Web Desk'
              : 'వెబ్ డెస్క్'}
          </Text>
        )}
        <View style={[styles.metaRow, { marginBottom: video?.duration ? s(15) : 0 }]}>
          <Text style={styles.publishedAt}>
            {t('PUBLISHED_ON')}{' '}
            {isInterview
              ? publishedTime(article?.createdAt ? article?.createdAt : publishedAt)
              : publishedTime(publishedAt ? publishedAt : article?.createdAt)}
          </Text>
          <View style={styles.verticalLine} />
          <Text style={styles.publishedAt}>
            {quotes?.readTime ? quotes?.readTime : article?.readTime ? article?.readTime : 1}
            {t('MIN_READ')}
          </Text>
          {video?.duration && (
            <>
              <View style={styles.verticalLine} />
              <Text style={styles.publishedAt}>
                {t('WATCH_TIME')}
                {video?.duration}
              </Text>
            </>
          )}
        </View>
      </View>
    </View>
  );
};
