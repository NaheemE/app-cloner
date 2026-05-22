import { FONT_FAMILY } from '@src/constants';
import { useState } from 'react';
import { View, Text } from 'react-native';
import { PieChart as GiftedPieChart } from 'react-native-gifted-charts';

const COLORS = [
  '#2cf135',
  '#4A90E2',
  '#50E3C2',
  '#F5A623',
  '#D0021B',
  '#641bba',
  '#8B572A',
  '#B8E986',
  '#195014',
];

const PieChart = ({ data }) => {
  const [activeItem, setActiveItem] = useState(null);

  const chartData = data.map((item, index) => ({
    value: Number(item.point),
    text: item.name,
    color: COLORS[index % COLORS.length],
    focused: activeItem?.text === item.name,
  }));

  const handlePress = (item) => {
    setActiveItem(item);
  };

  return (
    <View
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 20,
      }}
    >
      {chartData.length > 0 && (
        <GiftedPieChart
          data={chartData}
          radius={120}
          innerRadius={50}
          // innerCircleColor={'#FFFFFF'}
          focusOnPress
          onPress={handlePress}
          showText
          textColor="transparent"
          centerLabelComponent={() => {
            if (!activeItem) {
              return (
                <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                  <Text style={{ fontSize: 11, color: '#7F7F7F' }}>Tap a slice</Text>
                </View>
              );
            }
            return (
              <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ fontSize: 12, color: 'black', textAlign: 'center' }}>
                  {activeItem.text}
                </Text>
                <Text style={{ fontSize: 14, fontWeight: 'bold', marginTop: 4 }}>
                  {activeItem.value}
                </Text>
              </View>
            );
          }}
        />
      )}
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: 10,
          marginTop: 20,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {chartData?.map((item) => {
          return (
            <View style={{ flexDirection: 'row', gap: 4 }}>
              <View
                style={{ height: 20, width: 20, backgroundColor: item?.color, borderRadius: 20 }}
              />
              <Text
                style={{ fontFamily: FONT_FAMILY.INTER_MEDIUM, color: item.color }}
              >{`${item.text} : ${item.value}`}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};

export default PieChart;
