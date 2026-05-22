import { ScrollView, Text, View } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useStyles } from './useStyles';
import { termsData } from './termsData';

const TermsCondition = () => {
  const { colors } = useTheme();
  const styles = useStyles();

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {termsData.map((item, index) => (
          <>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </>
        ))}
      </View>
    </ScrollView>
  );
};

export default TermsCondition;
