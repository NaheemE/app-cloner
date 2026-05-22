import React from 'react';
import { View, ScrollView } from 'react-native';
import NewsTitle from '@src/components/newsTitle';
import { PodcastBlockType } from '@src/types/page';
import { useStyles } from './useStyles';
import { usePodcastBlock } from './usePodcastBlock';
import { PodcastItem } from './PodcastItem';

const PodcastBlock = ({ block }: { block: PodcastBlockType }) => {
  const { podcasts, onTitlePress, onPodcastPress } = usePodcastBlock({ block });
  const styles = useStyles();

  if (!podcasts.length) {
    return null;
  }

  return (
    <View style={styles.main}>
      <NewsTitle title={block?.title} color="red" textColor="white" onPress={onTitlePress} />

      <ScrollView horizontal contentContainerStyle={styles.cardContainer}>
        {podcasts?.map((podcast, index) => (
          <PodcastItem key={index} podcast={podcast} index={index} onPress={onPodcastPress} />
        ))}
      </ScrollView>
    </View>
  );
};

export default PodcastBlock;
