import { FlatList, Pressable, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '@src/route';
import { NavigationProp } from '@src/types/common';
import { s } from '@src/utils';
import { useStyles } from './useStyles';

type SubCategoryData = {
  categoryId: string;
  createdAt: Date;
  id: string;
  meta: object;
  name: string;
  slug: string;
  sortOrder: number;
  updatedAt: Date;
};

type SubCategoryListProps = {
  listData: SubCategoryData[];
};

const SubCategoryList = ({ listData }: SubCategoryListProps) => {
  const navigation = useNavigation<NavigationProp>();
  const styles = useStyles();

  return (
    <View>
      <FlatList
        bounces={false}
        style={styles.horizontalList}
        contentContainerStyle={{ height: s(50), paddingRight: s(10) }}
        data={listData}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => item?.id?.toString() || index.toString()}
        renderItem={({ item }) => {
          return (
            <Pressable
              onPress={() => {
                navigation.navigate(Routes.SubCategory, {
                  slug: item?.slug,
                  title: item.name,
                });
              }}
              style={styles.horizontalListContent}
            >
              <Text style={styles.itemText}>{item.name}</Text>
            </Pressable>
          );
        }}
      />
    </View>
  );
};

export default SubCategoryList;
