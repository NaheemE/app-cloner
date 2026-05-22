import { View, Pressable, Text } from 'react-native';
import { useTheme } from '@react-navigation/native';
import ImageComponent from '@src/components/Image';
import { FONT_FAMILY } from '@src/constants';
import { CustomTheme } from '@src/utils/theme';
import { useStyles } from './useStyles';
import { useAppSelector } from '@src/slice';
import { imageUriSelector } from '@src/utils/imageUriSelector';

interface TrendingNewsCardProps {
  item: any;
  onNavigateToDetails: (slug: string) => void;
  onNavigateToCategory: (slug: string, title: string) => void;
  onNavigateToSubCategory: (slug: string, title: string) => void;
}

export const TrendingNewsCard = ({
  item,
  onNavigateToDetails,
  onNavigateToCategory,
  onNavigateToSubCategory,
}: TrendingNewsCardProps) => {
  const styles = useStyles();
  const { colors } = useTheme() as CustomTheme;
  const { selectedLanguage } = useAppSelector((state) => state.language);

  return (
    <Pressable
      onPress={() => onNavigateToDetails(item.slug)}
      style={[styles.cardContainer, { backgroundColor: colors.background }]}
    >
      <ImageComponent
        source={{ uri: imageUriSelector(item?.image) }}
        style={styles.img}
        resizeMode="cover"
      />
      <View style={styles.details}>
        <View style={styles.status}>
          <Text style={[styles.statusText, { fontFamily: FONT_FAMILY.INTER_MEDIUM }]}>
            {item?.categoryId?.name?.[selectedLanguage]}
          </Text>
        </View>
        <View>
          <View style={styles.categoryTimeContainer}>
            <Pressable
              onPress={() => onNavigateToCategory(item?.categoryId?.slug, item?.categoryId?.name)}
            >
              <Text style={styles.category}>{item?.categoryId?.name?.[selectedLanguage]}</Text>
            </Pressable>
            <View style={styles.verticalLine} />
            <Pressable
              onPress={() =>
                onNavigateToSubCategory(item?.subCategoryId?.slug, item?.subCategoryId?.name)
              }
            >
              <Text style={styles.subCategory}>
                {item?.subCategoryId?.name?.[selectedLanguage]}
              </Text>
            </Pressable>
          </View>
          <Text style={styles.title} numberOfLines={2}>
            {item.title}
          </Text>
        </View>
      </View>
    </Pressable>
  );
};
