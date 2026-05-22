import { View, Dimensions, Text } from 'react-native';
import { BarChart as GiftedBarChart } from 'react-native-gifted-charts';
import { useChartStyles } from './useStyles';
import { CustomTheme, vs } from '@src/utils';
import { useTheme } from '@react-navigation/native';

const BarChart = ({ data }) => {
  const styles = useChartStyles();
  const { colors } = useTheme() as CustomTheme;

  const formattedData = data.map((item) => ({
    value: Number(item.point) || 0,
    label: item.name,
    frontColor: 'rgba(255, 0, 0, 0.8)',
  }));

  const values = formattedData.map((i) => i.value);
  const max = Math.max(...values);

  const adjustedMax = max * 1.15;

  return (
    <View style={styles.container}>
      <GiftedBarChart
        data={formattedData}
        width={Dimensions.get('window').width - vs(100)}
        noOfSections={formattedData?.length}
        maxValue={adjustedMax}
        height={vs(200)}
        barWidth={vs(40)}
        spacing={vs(20)}
        initialSpacing={vs(5)}
        yAxisColor="lightgray"
        xAxisColor="lightgray"
        xAxisLabelTextStyle={{ color: colors.text }}
        yAxisTextStyle={{ color: colors.text }}
        hideRules
        renderTooltip={(item) => {
          return (
            <View style={styles.barTooltip}>
              <Text style={styles.pointText}>{item.value}</Text>
            </View>
          );
        }}
      />
    </View>
  );
};

export default BarChart;
