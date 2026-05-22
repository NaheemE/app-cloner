import { Pressable, View, Text } from 'react-native';
import { useTheme } from '@react-navigation/native';
import TitleTag from '@src/components/TitleTag';
import { Routes } from '@src/route';
import ImageComponent from '@src/components/Image';
import { CustomTheme } from '@src/utils/theme';
import { useStyles } from './useStyles';
import { useAppSelector } from '@src/slice';
import { useTranslation } from 'react-i18next';

interface NewsCardProps {
  item: any;
  navigation: any;
}

export const NewsCard = ({ item, navigation }: NewsCardProps) => {
  const styles = useStyles();
  const { colors } = useTheme() as CustomTheme;
  const { selectedLanguage } = useAppSelector((state) => state.language);
  const { t } = useTranslation();

  return (
    <Pressable
      onPress={() => navigation.navigate(Routes.DetailsPage, { slug: item.slug })}
      style={{ ...styles.cardContainer, backgroundColor: colors.background }}
    >
      <ImageComponent
        source={{ uri: item?.image?.filename || item?.image?.sizes?.hd?.url }}
        style={styles.img}
      />
      <View>
        <Text style={{ ...styles.titleText, color: colors.text }} numberOfLines={3}>
          {item?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
          {item?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
          {item?.title}
        </Text>
        <View style={styles.categoryContainer}>
          <Pressable
            onPress={() =>
              navigation.navigate(Routes.Category, {
                slug: item?.categoryId?.slug,
                title: item?.categoryId?.name?.[selectedLanguage],
              })
            }
          >
            <Text style={{ ...styles.subText, color: colors.category }}>
              {item?.categoryId?.name?.[selectedLanguage]}
            </Text>
          </Pressable>
          <View style={{ ...styles.divider, backgroundColor: colors.border }} />
          <Pressable
            onPress={() =>
              navigation.navigate(Routes.SubCategory, {
                slug: item?.subCategoryId?.slug,
                title: item?.subCategoryId?.name?.[selectedLanguage],
              })
            }
          >
            <Text style={{ ...styles.subText, color: colors.subCategory }}>
              {item?.subCategoryId?.name?.[selectedLanguage]}
            </Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
};
