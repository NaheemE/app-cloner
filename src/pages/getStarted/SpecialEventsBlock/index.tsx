import React from 'react';
import { View } from 'react-native';
import VisualComponent from '@src/components/visualComponent';
import { useStyles } from './useStyles';
import { useSpecialEventsBlock } from './useSpecialEventsBlock';

export default function YouthFestivalBlock({ data, mode, title }: any) {
  const { leadingDistricts, topSchools } = useSpecialEventsBlock({ data });
  const styles = useStyles();

  return (
    <View style={styles.container}>
      {leadingDistricts.length > 0 && (
        <VisualComponent
          data={leadingDistricts}
          mode={mode}
          title={title || 'Leading District'}
          tableHeaders={['#', 'Districts', 'Points']}
        />
      )}
      {topSchools.length > 0 && (
        <VisualComponent
          data={topSchools}
          mode={mode}
          title={title || 'Top Performing Schools'}
          tableHeaders={['#', 'Schools', 'Points']}
        />
      )}
    </View>
  );
}
