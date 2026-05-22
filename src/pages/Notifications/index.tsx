import React, { memo } from 'react';
import { View, Text, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Scroll from '@src/components/bottomNavigation/ScrollViewWithBottomTab';
import { useStyles } from './useStyles';
import { useNotifications, NotificationItem } from './useNotifications';
import { Routes } from '@src/route';
import { BackIcon } from '@src/assets'; // Assuming BackIcon exists and is exported
import Header from '@src/components/header/header'; // Or use a custom header if needed

const Notifications = () => {
  const styles = useStyles();
  const { notifications, loading } = useNotifications();

  const renderItem = ({ item }: { item: NotificationItem }) => (
    <View style={styles.notificationItem}>
      <Text style={styles.dateText}>{item.date}</Text>
      <Text style={styles.titleText}>{item.title}</Text>
      <Text style={styles.descriptionText}>{item.description}</Text>
    </View>
  );

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.container}>
      <FlatList
        data={notifications}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          !loading ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No notifications</Text>
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
};

export default memo(Notifications);
