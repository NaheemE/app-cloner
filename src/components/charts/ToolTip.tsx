import { Circle, Group, RoundedRect, Text as SkiaText, SkFont } from '@shopify/react-native-skia';
import { SharedValue, useDerivedValue } from 'react-native-reanimated';
import { vs } from '@src/utils';

type ToolTipProps = {
  x: SharedValue<number>;
  y: SharedValue<number>;
  value: SharedValue<number>;
  chartBounds: { left: number; right: number; top: number; bottom: number };
  font: SkFont | null;
  isBarChart?: boolean;
};

export const ToolTip = ({ x, y, value, chartBounds, font, isBarChart = false }: ToolTipProps) => {
  const textValue = useDerivedValue(() => {
    // You can format it properly if it has decimals
    return String(Math.round(value.value));
  });

  const TOOLTIP_HEIGHT = vs(25);

  const textWidth = useDerivedValue(() => {
    if (!font) return 20;
    const glyphIds = font.getGlyphIDs(textValue.value);
    const widths = font.getGlyphWidths(glyphIds);
    return widths.reduce((sum, w) => sum + w, 0);
  });

  const tooltipWidth = useDerivedValue(() => textWidth.value + 16); // 8px padding on sides

  const rectX = useDerivedValue(() => {
    let idealX = x.value - tooltipWidth.value / 2;

    // Constrain to left edge
    if (idealX < chartBounds.left) {
      idealX = chartBounds.left;
    }
    // Constrain to right edge
    else if (idealX + tooltipWidth.value > chartBounds.right) {
      idealX = chartBounds.right - tooltipWidth.value;
    }

    return idealX;
  });

  const rectY = useDerivedValue(() => {
    // If there's enough space above the point, put it above, otherwise below
    return y.value > chartBounds.top + TOOLTIP_HEIGHT + 15
      ? y.value - TOOLTIP_HEIGHT - 10
      : y.value + 10;
  });

  const textX = useDerivedValue(() => {
    // Center the text perfectly within the rectangle
    return rectX.value + (tooltipWidth.value - textWidth.value) / 2;
  });

  const textY = useDerivedValue(() => {
    // approximate vertical center of the rect
    return rectY.value + TOOLTIP_HEIGHT / 2 + 4;
  });

  return (
    <Group>
      <RoundedRect
        x={rectX}
        y={rectY}
        width={tooltipWidth}
        height={TOOLTIP_HEIGHT}
        r={4}
        color="#282C3E"
      />
      {font ? <SkiaText x={textX} y={textY} font={font} text={textValue} color="white" /> : null}
      {!isBarChart && <Circle cx={x} cy={y} r={6} color="red" />}
    </Group>
  );
};
