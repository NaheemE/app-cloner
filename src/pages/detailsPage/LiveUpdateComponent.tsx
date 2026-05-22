import { View, Text } from 'react-native';
import { useStyles } from './useLiveUpdateComponentStyles';
import { useLiveUpdateComponent } from './useLiveUpdateComponent';

export default function LiveUpdateComponent({
  updates,
  liveUpdates,
}: {
  updates: { id: number; date: Date; content: any }[];
  liveUpdates: boolean;
}) {
  const styles = useStyles();
  const { getUpdateContent, getRelativeTime, getExactTime } = useLiveUpdateComponent();

  return (
    <View>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>Live Updates</Text>
        </View>

        <View style={styles.updatesContainer}>
          {updates?.map((update) => {
            const content = getUpdateContent(update);
            const relativeTime = getRelativeTime(update.date);
            const exactTime = getExactTime(update.date);

            return (
              <View key={update?.id} style={styles.updateCard}>
                <Text style={styles.relativeTime}>{relativeTime}</Text>
                <Text style={styles.exactTime}>{exactTime}</Text>
                <View style={styles.indicatorDot} />
                {content}
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}
