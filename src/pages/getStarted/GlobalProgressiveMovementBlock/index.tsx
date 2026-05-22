import { GlobalProgressiveMovementBlockType, NavigationProp } from '@src/types';
import { Text, TouchableOpacity, View } from 'react-native';
import { useStyles } from './useStyles';
import { useGlobalProgressive } from './useGlobalProgressive';
import { CustomTheme, vs } from '@src/utils';
import CustomTitle from './CustomTitle';
import { ImageComponent } from '@src/components';
import moment from 'moment';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import { useNavigation, useTheme } from '@react-navigation/native';
import { Routes } from '@src/route';
import { imageUriSelector } from '@src/utils/imageUriSelector';
import { useTranslation } from 'react-i18next';

interface GlobalProgressiveMovementBlockProps {
  block: GlobalProgressiveMovementBlockType;
  pageSlug: string;
}

const GlobalProgressiveMovementBlock = ({
  block,
  pageSlug,
}: GlobalProgressiveMovementBlockProps) => {
  const { t } = useTranslation();
  const styles = useStyles();
  const { colors } = useTheme() as CustomTheme;
  const navigation = useNavigation<NavigationProp>();
  const { featuredArticle, gridArticles, selectedLanguage } = useGlobalProgressive(block, pageSlug);

  const CategoryBadge = ({ title }: { title: string }) => {
    return (
      <View style={styles.badgeWrapper}>
        <Text style={styles.badgeTitle}>{title}</Text>
      </View>
    );
  };

  return (
    <View style={{ marginVertical: vs(10), paddingHorizontal: vs(10) }}>
      <CustomTitle title={block?.title} />
      <ImageComponent
        source={{ uri: imageUriSelector(featuredArticle?.image) }}
        style={styles.img}
      />
      <CategoryBadge title={featuredArticle?.categoryId?.name?.[selectedLanguage]} />
      <Text style={styles.featuredTitle} numberOfLines={3}>
        {featuredArticle?.title}
      </Text>
      <Text numberOfLines={6} style={styles.summary}>
        {featuredArticle?.summary}
      </Text>
      <Text style={[styles.date, { marginTop: vs(5) }]}>
        {moment(featuredArticle?.publishedAt).format('MMMM DD, YYYY')}
      </Text>
      <TouchableOpacity
        style={styles.readMoreWrapper}
        onPress={() => navigation.navigate(Routes.DetailsPage, { slug: featuredArticle?.slug })}
      >
        <Text style={styles.date}>{t('READ_MORE')}</Text>
        <FontAwesome6 name="arrow-right-long" color={colors.summary} size={vs(17)} />
      </TouchableOpacity>
      {gridArticles?.map((item) => {
        return (
          <TouchableOpacity
            onPress={() => navigation.navigate(Routes.DetailsPage, { slug: item?.slug })}
            activeOpacity={0.7}
            style={styles.gridWrapper}
            key={item?._id}
          >
            <ImageComponent
              source={{ uri: imageUriSelector(item?.image) }}
              style={{ ...styles.img, width: '40%', height: vs(120) }}
            />
            <View style={{ width: '60%', paddingLeft: vs(10) }}>
              <CategoryBadge title={item?.categoryId?.name?.[selectedLanguage]} />
              <Text style={styles.featuredTitle} numberOfLines={2}>
                {item?.title}
              </Text>
              <Text style={[styles.date, { marginTop: vs(5) }]}>
                {moment(item?.publishedAt).format('MMMM DD, YYYY')}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
export default GlobalProgressiveMovementBlock;
