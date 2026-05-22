import { View, TouchableWithoutFeedback } from 'react-native';
import { useState, useEffect } from 'react';
import { useChartStyles } from './useStyles';
import { CustomTheme, vs } from '@src/utils';
import { Circle, useFont, Line as SkiaLine, vec, LinearGradient } from '@shopify/react-native-skia';
import InterRegular from '@assets/fonts/Inter-Regular.ttf';
import { CartesianChart, Area, Line, useChartPressState } from 'victory-native';
import { ToolTip } from './ToolTip';
import { useTheme } from '@react-navigation/native';

type ChartData = {
  x: number;
  label: string;
  value: number;
};

const AreaChart = ({ data }) => {
  const styles = useChartStyles();
  const { colors } = useTheme() as CustomTheme;

  const formattedData: ChartData[] = data.map((item, index) => ({
    x: index,
    label: item.name,
    value: Number(item.point) || 0,
  }));

  const font = useFont(InterRegular, 11);
  const { state, isActive } = useChartPressState({ x: 0, y: { value: 0 } });
  const [isTooltipActive, setIsTooltipActive] = useState(false);

  useEffect(() => {
    if (isActive) {
      setIsTooltipActive(true);
    }
  }, [isActive]);

  if (!font) {
    return null;
  }

  return (
    <TouchableWithoutFeedback onPress={() => setIsTooltipActive(false)}>
      <View style={styles.container}>
        <CartesianChart
        data={formattedData}
        xKey="x"
        yKeys={['value']}
        domainPadding={{ right: vs(30), left: vs(2), top: vs(20) }}
        chartPressState={state}
        axisOptions={{
          lineColor: 'transparent',
          font: font,
          labelColor: colors.text,
          formatXLabel: (value) => {
            return formattedData[value]?.label ?? '';
          },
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

            <Area
              points={points.value}
              y0={chartBounds.bottom}
              curveType="natural"
              animate={{ type: 'timing', duration: 300 }}
            >
              <LinearGradient
                start={vec(chartBounds.left, chartBounds.top)}
                end={vec(chartBounds.left, chartBounds.bottom)}
                colors={['rgba(178, 174, 212, 0.9)', 'rgba(175, 197, 184, 0.2)']}
              />
            </Area>

            <Line
              points={points.value}
              color="#e1292c"
              strokeWidth={2}
              curveType="natural"
              animate={{ type: 'timing', duration: 300 }}
            />

            {isTooltipActive ? (
              <ToolTip
                x={state.x.position}
                y={state.y.value.position}
                value={state.y.value.value}
                chartBounds={chartBounds}
                font={font}
              />
            ) : null}
            {points.value.map((p, i) => (
              <Circle key={i} cx={p.x} cy={p.y} r={4} color="#e1292c" />
            ))}
          </>
        )}
      </CartesianChart>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default AreaChart;
