import { useEffect } from 'react';
import EncryptedStorage from 'react-native-encrypted-storage';
import { NotificationService } from '../services/notificationService';
import { isAndroid } from '@src/utils';
import { PermissionsAndroid } from 'react-native';
import messaging, {
  getMessaging,
  getToken,
  registerDeviceForRemoteMessages,
} from '@react-native-firebase/messaging';
import notifee, { AndroidImportance } from '@notifee/react-native';

export const usePushNotification = () => {
  const registerDeviceForMessaging = async () => {
    async function getFCMToken() {
      const _messaging = getMessaging();
      await registerDeviceForRemoteMessages(_messaging);
      const fcmToken = await getToken(_messaging);
      return fcmToken;
    }
    const pushToken = await getFCMToken();
    console.log('push token', pushToken);

    if (pushToken) {
      await EncryptedStorage.setItem('push_token', pushToken);
      await NotificationService.sendFcmToken({ token: pushToken });
    }
  };

  const requestPermission = async () => {
    if (isAndroid) {
      await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
    }

    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      console.log('Notification permission granted. Status:', authStatus);
    }
  };

  useEffect(() => {
    requestPermission();
    registerDeviceForMessaging();

    // Foreground notification handler
    const unsubscribe = messaging().onMessage(async (remoteMessage) => {
      console.log('remote message foreground', remoteMessage);
      
      const channelId = await notifee.createChannel({
        id: 'default',
        name: 'Default Channel',
        importance: AndroidImportance.HIGH,
      });

      await notifee.displayNotification({
        title: remoteMessage?.notification?.title,
        body: remoteMessage?.notification?.body,
        android: {
          channelId,
          pressAction: {
            id: 'default',
          },
        },
      });
    });

    return unsubscribe;
  }, []);
};
