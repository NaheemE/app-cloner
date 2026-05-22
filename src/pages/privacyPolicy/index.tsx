import { ScrollView, Text, View } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useStyles } from './useStyles';
import { privacyPolicydata } from './privayPolicyData';

const PrivacyPolicy = () => {
  const { colors } = useTheme();
  const styles = useStyles();

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {privacyPolicydata.map((item, index) => (
          <>
            <Text style={styles.title}>{item.title.toUpperCase()}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </>
        ))}
      </View>
    </ScrollView>
  );
};

export default PrivacyPolicy;
