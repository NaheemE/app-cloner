import React, { useState } from 'react';
import { Text, View } from 'react-native';
import PieChart from '../charts/PieChart';
import LineChart from '../charts/LineChart';
import BarChart from '../charts/BarChart';
import AreaChart from '../charts/AreaChart';
import TableComponent from '../charts/Table';
import { useStyles } from './useStyles';

const VisualComponent = ({ data, mode, title, tableHeaders }) => {
  const styles = useStyles();
  const [count, setCount] = useState(5);

  const loadMore = () => {
    setCount((prev) => prev + 5);
  };

  if (data?.length > 0) {
    switch (mode) {
      case 'area':
        return (
          <View style={styles.containerBox}>
            <Text style={styles.title}>{title}</Text>
            <AreaChart data={data} />
          </View>
        );
      case 'line':
        return (
          <View>
            <Text style={styles.title}>{title}</Text>
            <LineChart data={data} />
          </View>
        );
      case 'bar':
        return (
          <View style={styles.containerBox}>
            <Text style={styles.title}>{title}</Text>
            <BarChart data={data} />
          </View>
        );
      case 'pie':
        return (
          <View>
            <Text style={styles.title}>{title}</Text>
            <PieChart data={data} />
          </View>
        );
      default:
        return (
          <TableComponent
            title={title}
            headers={tableHeaders || ['#', 'Districts', 'Points']}
            data={data}
            visibleCount={count}
            onLoadMore={loadMore}
          />
        );
    }
  } else {
    return <></>;
  }
};

export default VisualComponent;
