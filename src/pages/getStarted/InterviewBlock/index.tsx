import { ImageBackground, Pressable, Text, View } from 'react-native';
import SwiperFlatList from 'react-native-swiper-flatlist';
import { useTheme } from '@react-navigation/native';
import { InterviewBlockType } from '@src/types/page';
import { s } from '@src/utils/scale';
import { Routes } from '@src/route';
import NewsTitle from '@src/components/newsTitle';
import { FONT_FAMILY } from '@src/constants';
import { useStyles } from './useStyles';
import { useInterviewBlock } from './useInterviewBlock';
import { ImageComponent } from '@src/components';
import { imageUriSelector } from '@src/utils/imageUriSelector';

export default function InterviewBlock({ block }: { block: InterviewBlockType }) {
  const { highlight, interviews, navigation, onHighlightPress, onTitlePress } = useInterviewBlock({
    block,
  });
  const styles = useStyles();
  const { colors } = useTheme();

  const renderCard = ({ item }: { item: any; index: number }) => (
    <Pressable
      onPress={() => navigation.push(Routes.DetailsPage, { slug: item.slug, interview: true })}
      style={styles.cardMainContainer}
    >
      <View style={{ ...styles.cardContainer, backgroundColor: colors.background }}>
        <View style={styles.intervieweContainer}>
          <ImageComponent
            source={{
              uri: imageUriSelector(item?.image),
            }}
            style={styles.authorImg}
            resizeMode="cover"
          />
          <View style={{ marginLeft: s(10) }}>
            <Text style={{ ...styles.nameText, color: colors.text }}>{item?.interviewee}</Text>
            <Text style={{ ...styles.roleText, color: colors.text }}>{item?.role}</Text>
          </View>
        </View>
        <View style={{ ...styles.horizontalLine, backgroundColor: colors.border }} />
        <Text numberOfLines={2} style={{ ...styles.titleText, color: colors.text }}>
          {item?.title}
        </Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.main}>
      <Pressable onPress={onHighlightPress}>
        <ImageBackground
          source={{ uri: 'https://frontdevprajasakti.faircode.co/images/interviewbg.webp' }}
          style={styles.imgBg}
          resizeMode="cover"
        >
          <View style={styles.imgOverlay}>
            <View style={styles.titleContainer}>
              <NewsTitle title={block?.title} textColor="white" onPress={onTitlePress} />
            </View>
            <View style={styles.highlightContainer}>
              <View style={styles.author}>
                <ImageComponent
                  source={{ uri: imageUriSelector(highlight?.image) }}
                  style={styles.authorImg}
                  resizeMode="cover"
                />
                <Text style={styles.authorName}>{highlight?.interviewee}</Text>
                <Text
                  style={{ color: 'white', fontSize: s(10), fontFamily: FONT_FAMILY.INTER_MEDIUM }}
                >
                  {highlight?.role}
                </Text>
              </View>
              <View style={styles.VericalLine} />
              <View style={styles.contentContainer}>
                <Text
                  numberOfLines={2}
                  style={{ color: 'white', fontFamily: FONT_FAMILY.INTER_BOLD }}
                >
                  {highlight?.title}
                </Text>
              </View>
            </View>
            <SwiperFlatList
              autoplay
              autoplayLoop
              data={interviews}
              renderItem={renderCard}
              keyExtractor={(item) => item?.id}
              showPagination
              paginationStyleItem={styles.paginationStyle}
            />
          </View>
        </ImageBackground>
      </Pressable>
    </View>
  );
}
