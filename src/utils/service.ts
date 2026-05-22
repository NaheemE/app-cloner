import axios from 'axios';
import EncryptedStorage from 'react-native-encrypted-storage';
import NetInfo from '@react-native-community/netinfo';
import Config from 'react-native-config';
import { Store } from '@reduxjs/toolkit';

const service = axios.create({ baseURL: Config.PUBLIC_API_URL, timeout: 60000 });

const setupInterceptors = (_store: Store) => {
  service.interceptors.request.use(
    async (config: any) => {
      const controller = new AbortController();
      const info = await NetInfo.fetch();
      if (!info.isConnected) {
        controller.abort();
      }
      const token = await EncryptedStorage.getItem('token');
      config.headers.Accept = 'application/json';
      return { ...config, signal: controller.signal };
    },
    (error: any) => {
      Promise.reject(error);
    },
  );
  service.interceptors.response.use(
    (response: any) => {
      return response;
    },
    async (error: any) => {
      if (error.code === 'ERR_CANCELED') {
        return {
          data: { wsDisplayMessage: 'Please check your network' },
        };
      }

      let originalRequest = error.config;
      if (
        (error?.response?.data?.status === 401 && !publicEndpoints.includes(originalRequest.url)) ||
        error?.response?.status === 429
      ) {
        return Promise.reject(error?.response?.data || 'something went wrong');
      }
      return error?.response;
    },
  );
};

export { setupInterceptors };
export default service;
