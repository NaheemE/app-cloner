import { View, Text, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation, useTheme } from '@react-navigation/native';
import { s } from '@src/utils/scale';
import { useTitleHeaderStyles } from './useStyles';

interface TitleHeaderProps {
  title: string;
  onBackPress?: () => void;
}

export const TitleHeader: React.FC<TitleHeaderProps> = ({ title, onBackPress }) => {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const styles = useTitleHeaderStyles();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <TouchableOpacity
        onPress={onBackPress || navigation.goBack}
        style={styles.backButton}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons name="arrow-back" size={s(24)} color={colors.text} />
      </TouchableOpacity>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
    </View>
  );
};
