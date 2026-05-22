import { navigate } from '@src/navigation/main';
import { Routes } from '@src/route';
import { Alert } from 'react-native';

export const loginAlert = () => {
  Alert.alert('Login Required', 'Please login and try again', [
    {
      text: 'Cancel',
      onPress: () => console.log('Cancel Pressed'),
      style: 'cancel',
    },
    { text: 'Login', onPress: () => navigate(Routes.Login, { from: true }) },
  ]);
};
