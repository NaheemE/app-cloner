import { Fragment } from 'react';
import { Text, View, Pressable, ScrollView } from 'react-native';
import { useBottomFilterStyles } from './useStyles';
import { TopSecondaryLinksType } from '@src/types';
import { ArrowRightIcon } from '@src/assets';
import { inAppBrowser, vs } from '@src/utils';

function BottomFilters({
  data,
  secondaryTitle,
}: {
  data: TopSecondaryLinksType[];
  secondaryTitle: string;
}) {
  const styles = useBottomFilterStyles();

  return (
    <View style={styles.SecondaryTopBarWrapper}>
      <Text style={styles.secondaryTitle}>{secondaryTitle}</Text>
      <ArrowRightIcon height={vs(12)} width={vs(15)} style={{ marginRight: vs(5) }} />
      <View style={styles.divider} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {data?.map((item, index) => (
          <Fragment key={item?.id ?? index}>
            <Pressable style={{ marginRight: vs(10) }} onPress={() => inAppBrowser(item?.link)}>
              <Text style={styles.linkText}>{item?.label}</Text>
            </Pressable>
            {data?.length > index + 1 && <View style={styles.divider} />}
          </Fragment>
        ))}
      </ScrollView>
    </View>
  );
}

export default BottomFilters;
