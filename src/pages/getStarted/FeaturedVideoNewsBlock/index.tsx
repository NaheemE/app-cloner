import { FlatList, Image, Pressable, Text, View } from 'react-native';
import Config from 'react-native-config';
import { vs } from '@src/utils/scale';
import { Routes } from '@src/route';
import NewsTitle from '@src/components/newsTitle';
import TitleTag from '@src/components/TitleTag';
import CategoryBlock from '@src/components/categoryBlock/CategoryBlock';
import { FeaturedVideoNewsBlockType } from '@src/types/page';
import { useStyles } from './useStyles';
import { useFeaturedVideoNewsBlock } from './useFeaturedVideoNewsBlock';
import { useAppSelector } from '@src/slice';
import { useTranslation } from 'react-i18next';

export default function FeaturedVideoNewsBlock({
  block,
  pageSlug,
}: {
  block: FeaturedVideoNewsBlockType;
  pageSlug: string;
}) {
  const { t } = useTranslation();
  const { data, first, navigation, onTitlePress, onVideoCategoryPress, onVideoSubCategoryPress } =
    useFeaturedVideoNewsBlock({
      block,
      pageSlug,
    });
  const styles = useStyles();
  const { selectedLanguage } = useAppSelector((state) => state.language);
  const renderList = ({ item }: { item: any; index: number }) => (
    <Pressable
      style={styles.flatlistItem}
      onPress={() =>
        navigation.push(Routes.DetailsPage, {
          slug: item.slug,
        })
      }
    >
      <Text style={styles.bulletPoint}>{'\u25A0'}</Text>
      <Text style={styles.itemTitle} numberOfLines={2}>
        {item?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
        {item?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
        {item?.title}
      </Text>
    </Pressable>
  );
  return (
    <View style={styles.container}>
      <NewsTitle title={block?.title} color="blue" onPress={onTitlePress} />
      <FlatList
        data={data}
        renderItem={renderList}
        keyExtractor={(item) => item.id.toString()}
        scrollEnabled={false}
      />
      <Text style={styles.watchMoreText}>{t('WATCH_MORE')}</Text>
      <Pressable
        onPress={() =>
          navigation.push(Routes.DetailsPage, {
            slug: first.slug,
          })
        }
      >
        <Image
          source={{
            uri: `${Config.PUBLIC_IMG_STORE_URL}/${
              first?.image?.sizes?.ld?.filename
                ? first?.image?.sizes?.ld?.filename?.replace('/media/', '')
                : first?.image?.url?.replace('/media/', '')
            }`,
          }}
          style={styles.img}
        />
        <View style={{}}>
          <Text style={styles.titleText} numberOfLines={3}>
            {first?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
            {first?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
            {first?.title}
          </Text>
          <View
            style={{
              marginVertical: vs(10),
            }}
          >
            <CategoryBlock
              leftText={first?.categoryId?.name?.toUpperCase()}
              rightText={first?.subCategoryId?.name?.[selectedLanguage]?.toUpperCase()}
              onPressLeft={onVideoCategoryPress}
              onPressRight={onVideoSubCategoryPress}
              leftTextStyle={styles.categoryText}
              seperatorStyle={styles.verticalLine}
              rightTextStyle={styles.subCategoryText}
            />
          </View>
          <Text style={styles.summaryText}>{first?.summary}</Text>
        </View>
      </Pressable>
    </View>
  );
}
