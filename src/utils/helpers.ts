import EncryptedStorage from 'react-native-encrypted-storage';
import { isJwtExpired } from 'jwt-check-expiration';
export function isAmount(str: any) {
  if (typeof str !== 'string') {
    return false;
  }
  return /^[0-9]{0,7}(\.[0-9]{0,2})?$/.test(str);
}

export const getToken = async () => {
  try {
    const storedToken = await EncryptedStorage.getItem('token');
    const expiredOrNot = await isJwtExpired(storedToken);

    if (storedToken) {
      if (!expiredOrNot) {
        return true;
      } else {
        console.log('Token has expired.');
        return false;
      }
    } else {
      console.log('No token found.');
      return false;
    }
  } catch (error) {
    console.error('Error checking token validity:', error);
    return false;
  }
};

export function makeRandom(length: number) {
  let result = '';
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const charactersLength = characters.length;
  let counter = 0;
  while (counter < length) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
    counter += 1;
  }
  return result;
}

export const formatDateToIndiaTimeZone = (date: Date) => {
  const d = new Date(date);

  const formattedDate = d.toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const formattedTime = d.toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  return {
    formattedDate,
    formattedTime,
  };
};
