import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useStyles } from './useStyles';
import { useAppSelector } from '@src/slice';
import { useTranslation } from 'react-i18next';

interface Tag {
  slug: string;
  name: string;
}

interface TagsListProps {
  tags: Tag[];
  onTagPress: (slug: string, name: string) => void;
}

const TagsList: React.FC<TagsListProps> = ({ tags, onTagPress }) => {
  const styles = useStyles();
  const { selectedLanguage } = useAppSelector((store) => store.language);
  const { t } = useTranslation();

  if (!tags?.length) {
    return null;
  }

  return (
    <View style={styles.tagsContainer}>
      <Text style={styles.tagsLabel}>{t('TAGS')}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {tags.map((tag, index) => {
          const tagName = typeof tag.name === 'object' ? tag?.name?.[selectedLanguage] : tag?.name;
          return (
            <TouchableOpacity
              key={index}
              style={styles.tagButton}
              onPress={() => onTagPress(tag.slug, tagName)}
            >
              <Text style={styles.tagText}>{tagName}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default TagsList;
