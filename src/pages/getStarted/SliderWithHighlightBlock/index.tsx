import React from 'react';
import { Text, View, Pressable, Linking } from 'react-native';
import { SliderWithHighlightBlockType } from '@src/types/page';
import { vs } from '@src/utils/scale';
import SwiperFlatList from 'react-native-swiper-flatlist';
import ImageComponent from '@src/components/Image';
import { useStyles } from './useStyles';
import { useSliderWithHighlightBlock } from './useSliderWithHighlightBlock';

export default function SliderWithHighlightBlock({
  block,
}: {
  block: SliderWithHighlightBlockType;
}) {
  const { data, colors: cardColors } = useSliderWithHighlightBlock({ block });
  const styles = useStyles();

  const renderCard = ({ item, index }: { item: any; index: number }) => {
    const color = cardColors[index % cardColors.length];
    return (
      <>
        <View style={{ ...styles.cardImg, backgroundColor: color }}>
          <ImageComponent
            source={{ uri: item?.image?.sizes?.ld?.filename ?? item?.image?.filename }}
            style={styles.Img}
          />
        </View>
        <View key={index} style={{ ...styles.cardContainer, borderTopColor: color }}>
          <Text style={styles.cardTitle}>{item?.title}</Text>
          {item?.content?.length > 0 ? (
            item?.content?.map((contentItem: any, idx: number) => (
              <View key={idx} style={styles.pointsContainer}>
                <Text style={{ color: '#36454F', marginLeft: vs(6) }}>{'\u2B24' + ' '} </Text>
                <Text style={{ color: '#36454F' }}>{contentItem?.point}</Text>
              </View>
            ))
          ) : (
            <></>
          )}
        </View>
      </>
    );
  };

  const renderVerticalCard = ({ item }: { item: any; index: number }) => {
    return (
      <Pressable
        style={styles.verticalCardContainer}
        onPress={() => {
          item?.link ? Linking.openURL(item?.link) : null;
        }}
      >
        <Text style={styles.verticalCardText}>{item?.highlightText}</Text>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>{block?.title} </Text>
        <Text style={styles.symbolText}>&#10095;&#10095;&#10095;</Text>
      </View>

      <View>
        <SwiperFlatList
          autoplay
          autoplayLoop
          data={data?.highlights ?? block?.highlights}
          renderItem={renderVerticalCard}
          vertical={true}
          disableGesture={true}
          index={0}
          getItemLayout={(_, index) => ({
            length: vs(50),
            offset: vs(50) * index,
            index,
          })}
        />
      </View>
      <SwiperFlatList
        autoplay
        autoplayLoop
        data={data?.imageTexts ?? block?.imageTexts}
        renderItem={renderCard}
      />
    </View>
  );
}
