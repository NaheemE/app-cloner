import { Text, View, Pressable } from 'react-native';
import React from 'react';
import { useStyles } from './useStyles';

export type Tab = {
  id: string;
  name: string;
};

export interface BookMarkTabsProps {
  tabs: Tab[];
  activeTab: string;
  onTabPress: (id: string) => void;
}

const BookMarkTabs = ({ tabs, activeTab, onTabPress }: BookMarkTabsProps) => {
  const styles = useStyles();

  return (
    <View style={styles.tabContainer}>
      {tabs.map((tab, index) => (
        <Pressable
          key={index}
          style={[styles.tab, activeTab === tab.id && styles.activeTab]}
          onPress={() => onTabPress(tab.id)}
        >
          <Text
            allowFontScaling={false}
            style={[styles.tabText, activeTab === tab.id && styles.activeTabText]}
          >
            {tab.name}
          </Text>
        </Pressable>
      ))}
    </View>
  );
};

export default BookMarkTabs;
