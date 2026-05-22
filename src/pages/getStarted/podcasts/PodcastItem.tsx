import { useTranslation } from 'react-i18next';
import React from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import Config from 'react-native-config';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { s } from '@src/utils/scale';
import { useStyles } from './useStyles';
interface PodcastItemProps {
  podcast: any;
  index: number;
  onPress: (podcast: any) => void;
}
export const PodcastItem = ({ podcast, index, onPress }: PodcastItemProps) => {
  const { t } = useTranslation();
  const styles = useStyles();
  return (
    <Pressable style={styles.podcastItem} onPress={() => onPress(podcast)}>
      <View style={styles.podcastImageContainer}>
        <Image
          source={{
            uri: `${Config.PUBLIC_IMG_STORE_URL}/${podcast?.thumbnail?.url?.replace(
              '/media/',
              '',
            )}`,
          }}
          style={styles.podcastImage}
          resizeMode="cover"
        />

        <View style={styles.indexBadge}>
          <Text style={styles.indexText}>{`${index + 1}`.padStart(2, '0')}</Text>
        </View>
      </View>
      <Text style={styles.podcastTitle} numberOfLines={3}>
        {podcast.title}
      </Text>
      <View style={styles.tagsContainer}>
        {podcast?.tags?.map((tag: any, tagIndex: number) => (
          <React.Fragment key={tagIndex}>
            <Text style={styles.tagText}>{tag.name}</Text>
            {tagIndex < podcast.tags.length - 1 && <View style={styles.tagSeparator} />}
          </React.Fragment>
        ))}
      </View>
      <View style={styles.listenButton}>
        <Text style={styles.listenButtonText}>{t('START_LISTENING')}</Text>
        <Ionicons name="play-circle-sharp" color={'black'} size={s(25)} />
      </View>
    </Pressable>
  );
};
