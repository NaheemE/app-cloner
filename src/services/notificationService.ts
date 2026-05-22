import EncryptedStorage from 'react-native-encrypted-storage';
import Config from 'react-native-config';
import service from '@src/utils/service';

export const NotificationService = {
  sendFcmToken: async (params: { token: string }) => {
    const token = await EncryptedStorage.getItem('token');
    if (!token) {
      return;
    }
    try {
      const res = await service.post(`${Config.PUBLIC_API_URL}/api/fcm-tokens`, params);
      if (res?.data) {
        return res.data;
      } else {
        throw new Error('Something went wrong');
      }
    } catch (error) {
      return error;
    }
  },
};
