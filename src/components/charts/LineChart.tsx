import { View } from 'react-native';
import { useChartStyles } from './useStyles';
import { CustomTheme, vs } from '@src/utils';
import { Circle, useFont, Line as SkiaLine, vec } from '@shopify/react-native-skia';
import InterRegular from '@assets/fonts/Inter-Regular.ttf';
import { CartesianChart, Line, useChartPressState } from 'victory-native';
import { ToolTip } from './ToolTip';
import { useTheme } from '@react-navigation/native';

type ChartData = {
  x: number;
  label: string;
  value: number;
};

const LineChart = ({ data }) => {
  const styles = useChartStyles();
  const { colors } = useTheme() as CustomTheme;

  const formattedData: ChartData[] = data.map((item, index) => ({
    x: index,
    label: item.name,
    value: Number(item.point) || 0,
  }));

  const font = useFont(InterRegular, 12);
  const { state, isActive } = useChartPressState({ x: 0, y: { value: 0 } });

  return (
    <View style={styles.container}>
      <CartesianChart
        data={formattedData}
        xKey="x"
        yKeys={['value']}
        domainPadding={{ right: vs(20) }}
        chartPressState={state}
        axisOptions={{
          font: font,
          labelColor: colors.text,
          formatXLabel: (value) => {
            return formattedData[value]?.label ?? '';
          },
          lineColor: 'transparent',
        }}
      >
        {({ points, chartBounds }) => (
          <>
            {/* X-axis line (bottom) */}
            <SkiaLine
              p1={vec(chartBounds.left, chartBounds.bottom)}
              p2={vec(chartBounds.right, chartBounds.bottom)}
              color={colors.text}
              strokeWidth={1}
            />
            {/* Y-axis line (left) */}
            <SkiaLine
              p1={vec(chartBounds.left, chartBounds.top)}
              p2={vec(chartBounds.left, chartBounds.bottom)}
              color={colors.text}
              strokeWidth={1}
            />
            <Line points={points.value} color="red" strokeWidth={2} />
            {isActive ? (
              <ToolTip
                x={state.x.position}
                y={state.y.value.position}
                value={state.y.value.value}
                chartBounds={chartBounds}
                font={font}
              />
            ) : null}
            {points.value.map((p, i) => (
              <Circle key={i} cx={p.x} cy={p.y} r={4} color="red" />
            ))}
          </>
        )}
      </CartesianChart>
    </View>
  );
};

export default LineChart;
