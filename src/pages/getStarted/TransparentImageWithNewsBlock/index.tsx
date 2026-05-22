import { useTranslation } from 'react-i18next';
import React from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import ImageComponent from '@src/components/Image';
import { TransparentImageWithNewsBlockType } from '@src/types/page';
import { useStyles } from './useStyles';
import { useTransparentImageWithNewsBlock } from './useTransparentImageWithNewsBlock';
export default function TransparentImageWithNewsBlock({
  block,
}: {
  block: TransparentImageWithNewsBlockType;
}) {
  const { t } = useTranslation();
  const {
    heroImage,
    backgroundImage,
    article,
    onCategoryPress,
    onSubCategoryPress,
    onReadMorePress,
  } = useTransparentImageWithNewsBlock({
    block,
  });
  const styles = useStyles();
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Content Section */}
      <View style={styles.contentContainer}>
        <Text style={styles.title}>{article?.title}</Text>
        <View style={styles.categoryContainer}>
          <Pressable onPress={onCategoryPress}>
            <Text style={styles.categoryText}>{article?.categoryId?.name}</Text>
          </Pressable>
          <Pressable onPress={onSubCategoryPress}>
            <Text style={styles.subCategoryText}>{article?.subCategoryId?.name}</Text>
          </Pressable>
        </View>
        <Text style={styles.summary}>{article?.summary}</Text>
        <Pressable onPress={onReadMorePress} style={styles.readMoreButton}>
          <Text style={styles.readMoreText}>{t('CONTINUE_READING')}</Text>
        </Pressable>
      </View>

      {/* Hero Image */}
      {heroImage && (
        <ImageComponent
          source={{
            uri: heroImage?.sizes?.md?.filename,
          }}
          style={styles.heroImage}
        />
      )}

      {/* Background Image */}
      {backgroundImage && (
        <ImageComponent
          source={{
            uri: backgroundImage?.sizes?.md?.filename,
          }}
          style={styles.backgroundImage}
        />
      )}
    </ScrollView>
  );
}
