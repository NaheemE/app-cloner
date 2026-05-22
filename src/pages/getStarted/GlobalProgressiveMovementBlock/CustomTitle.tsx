import { Text, View } from 'react-native';
import { useStyles } from './useStyles';

const CustomTitle = ({ title }: { title: string }) => {
  const styles = useStyles();

  return (
    <View style={styles.titleWrapper}>
      <View style={styles.dot} />
      <Text style={styles.title}>{title}</Text>
      <View style={styles.line} />
    </View>
  );
};

export default CustomTitle;
