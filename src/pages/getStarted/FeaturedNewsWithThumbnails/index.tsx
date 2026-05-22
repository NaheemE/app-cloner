import { Text, View, FlatList, Pressable } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { FeaturedNewsWithThumbnailsType } from '@src/types/page';
import { vs } from '@src/utils/scale';
import NewsTitle from '@src/components/newsTitle';
import ImageComponent from '@src/components/Image';
import { Routes } from '@src/route';
import TitleTag from '@src/components/TitleTag';
import { CustomTheme } from '@src/utils/theme';
import { cleanText } from '@src/utils';
import { useStyles } from './useStyles';
import { useFeaturedNewsWithThumbnails } from './useFeaturedNewsWithThumbnails';
import { useTranslation } from 'react-i18next';

interface BlockComponentProps {
  block: FeaturedNewsWithThumbnailsType;
  pageSlug: string;
}

const FeaturedNewsWithThumbnails = ({ block, pageSlug }: BlockComponentProps) => {
  const { data, first, navigation, onTitlePress } = useFeaturedNewsWithThumbnails({
    block,
    pageSlug,
  });
  const styles = useStyles();
  const { colors } = useTheme() as CustomTheme;
  const { t } = useTranslation();

  const renderList = ({ item }: { item: any; index: number }) => (
    <Pressable
      style={styles.flatlistItem}
      onPress={() => navigation.push(Routes.DetailsPage, { slug: item.slug })}
    >
      <View style={styles.contentContainer}>
        <ImageComponent
          source={{
            uri: item?.image?.sizes?.sd ? item?.image?.sizes?.sd?.filename : item?.image?.url,
          }}
          style={styles.smallImage}
          resizeMode="stretch"
        />
        <Text style={{ ...styles.itemTitle, color: colors.text }} numberOfLines={2}>
          {cleanText(item?.title)}
        </Text>
      </View>
    </Pressable>
  );

  if (Object.keys(first).length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <NewsTitle title={block?.title ?? ''} onPress={onTitlePress} />
      <Pressable onPress={() => navigation.push(Routes.DetailsPage, { slug: first.slug })}>
        <ImageComponent
          source={{
            uri: first?.image?.sizes?.sd ? first?.image?.sizes?.sd?.filename : first?.image?.url,
          }}
          style={styles.img}
        />
        <View style={{ marginTop: vs(10), gap: vs(10) }}>
          <Text style={styles.firstItemTitle} numberOfLines={3}>
            {first?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
            {first?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
            {first?.title}
          </Text>
          <Text style={{ ...styles.summaryText, color: colors.summary }}>{first?.summary}</Text>
        </View>
      </Pressable>
      <FlatList
        data={data}
        renderItem={renderList}
        keyExtractor={(item) => item?.id.toString()}
        contentContainerStyle={{ marginTop: vs(12), gap: vs(10) }}
        scrollEnabled={false}
        ItemSeparatorComponent={() => <View style={styles.seperatorLine} />}
      />
    </View>
  );
};

export default FeaturedNewsWithThumbnails;
