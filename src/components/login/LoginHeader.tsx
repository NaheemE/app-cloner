import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '@src/route';
import { vs } from '@utils/index';
import { PrajaSaktiIcon } from '@assets/index';
import { useLoginHeaderStyles } from './useStyles';

interface LoginHeaderProps {
  onClose?: () => void;
}
const logo = require('@assets/imgs/logo.png');

export const LoginHeader: React.FC<LoginHeaderProps> = ({ onClose }) => {
  const styles = useLoginHeaderStyles();
  const navigation = useNavigation<any>();

  return (
    <View style={styles.topContainer}>
      <View style={styles.yellowBar} />
      <View style={styles.imageContainer}>
        <PrajaSaktiIcon width={vs(145)} height={vs(45)} />
      </View>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => (onClose ? onClose() : navigation.replace(Routes.GetStarted))}
        style={styles.closeButton}
      >
        <Ionicons name="close" size={vs(25)} color={styles.closeIcon.color} />
      </TouchableOpacity>
    </View>
  );
};
