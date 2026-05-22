import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { vs } from '@src/utils/scale';
import GetStarted from '@src/pages/getStarted';
import { useStyles } from './useStyles';

export default function Category(props: any) {
  const { colors } = useTheme();
  const styles = useStyles();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Icon
            name="arrow-back"
            size={vs(24)}
            color={colors.text}
            style={styles.icon}
            onPress={() => props?.navigation.goBack()}
          />
          <Text style={styles.title}>{props?.route?.params?.title}</Text>
        </View>
      </View>
      <GetStarted
        navigation={props.navigation}
        slug={props?.route?.params?.slug}
        header={false}
        fromCategory={true}
      />
    </SafeAreaView>
  );
}
