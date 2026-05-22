import { View, Text, Pressable, ColorValue } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '@src/route';
import { NavigationProp } from '@src/types/common';
import { useStyles } from './useStyles';
import { useAppSelector } from '@src/slice';

interface CategoryTimeContainerProps {
  categoryId: {
    slug: string;
    name: {
      [key: string]: string;
    };
  };
  subCategoryId: {
    slug: string;
    name: {
      [key: string]: string;
    };
  };
  invertTextColor?: boolean;
  categoryTextColor?: ColorValue | null;
}

export default function CategoryTimeContainer({
  categoryId,
  subCategoryId,
  invertTextColor = false,
  categoryTextColor = null,
}: CategoryTimeContainerProps) {
  const navigation = useNavigation<NavigationProp>();
  const { selectedLanguage } = useAppSelector((state) => state.language);
  const styles = useStyles(invertTextColor, categoryTextColor);

  return (
    <View style={styles.container}>
      <Pressable
        style={{ flexShrink: 1 }}
        onPress={() =>
          navigation.navigate(Routes.Category, {
            slug: categoryId?.slug,
            title: categoryId?.name?.[selectedLanguage],
          })
        }
      >
        <Text style={styles.category}>{categoryId?.name?.[selectedLanguage]}</Text>
      </Pressable>
      <View style={styles.verticalLine} />
      <Pressable
        style={{ flexShrink: 1 }}
        onPress={() =>
          navigation.navigate(Routes.SubCategory, {
            slug: subCategoryId?.slug,
            title: subCategoryId?.name?.[selectedLanguage],
          })
        }
      >
        <Text style={styles.subCategory}>
          {subCategoryId?.name?.[selectedLanguage] || subCategoryId?.slug}
        </Text>
      </Pressable>
    </View>
  );
}
