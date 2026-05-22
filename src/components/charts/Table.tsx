import React from 'react';
import { View, Text, FlatList, Pressable, Image, ActivityIndicator } from 'react-native';
import { useTableStyles } from './useStyles';

export default function TableComponent({ title, headers, data, visibleCount, onLoadMore }: any) {
  const styles = useTableStyles();

  const renderRow = ({ item, index }) => (
    <View style={styles.row}>
      <Text style={[styles.cell, styles.leftAlign]}>{item?.col1 || index + 1}</Text>
      <Text style={[styles.cell]} numberOfLines={1}>
        {item.name}
      </Text>
      <Text style={[styles.cell, styles.centerAlign]}>{item.point}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Title Section */}
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {/* {iconSrc && <Image source={{ uri: iconSrc }} style={styles.icon} />} */}
      </View>

      {/* Table Headers */}
      <View style={styles.tableHeader}>
        {headers?.map((header, index) => (
          <Text
            key={index}
            style={[
              styles.headerText,
              index === 2 ? styles.centerAlign : index === 0 ? styles.leftAlign : null,
            ]}
          >
            {header}
          </Text>
        ))}
      </View>

      {/* Data Rows */}
      {!data?.length ? (
        <ActivityIndicator size="large" color="#f00" />
      ) : (
        <FlatList
          data={data.slice(0, visibleCount)}
          renderItem={renderRow}
          keyExtractor={(item, index) => `${item.name}-${index}`}
        />
      )}

      {/* Load More Button */}
      {visibleCount < data?.length && (
        <Pressable onPress={onLoadMore} style={styles.loadMoreButton}>
          <Text style={styles.loadMoreText}>More</Text>
        </Pressable>
      )}
    </View>
  );
}
