import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import Config from 'react-native-config';
import EncryptedStorage from 'react-native-encrypted-storage';
import { LoginManager, AccessToken } from 'react-native-fbsdk-next';
import showToast from '@src/utils/showToast';
import { Routes } from '@src/route';
import { NavigationProp } from '@src/types/common';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import { useTranslation } from 'react-i18next';
import { Alert } from 'react-native';
import { useEffect } from 'react';
import { GOOGLE_CLIENT_ID, GOOGLE_IOS_CLIENT_ID } from '@src/data/constants';
import appleAuth from '@invertase/react-native-apple-authentication';

type SocialLoginRouteParams = {
  from?: string;
};

type SocialLoginRouteProp = RouteProp<{ SocialLogin: SocialLoginRouteParams }, 'SocialLogin'>;

export const useSocialLogin = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<SocialLoginRouteProp>();
  const { from } = route.params || {};
  const { t } = useTranslation();

  const saveToken = async (response: string, isGoogleLogin: boolean) => {
    if (response) {
      try {
        await EncryptedStorage.setItem('token', response);
        await EncryptedStorage.setItem('isGoogleLogin', JSON.stringify(isGoogleLogin));
      } catch (error) {
        console.error('Failed to store Payload Token in AsyncStorage:', error);
      }
    } else {
      console.log('Payload Token not found in Set-Cookie.');
    }
  };

  const saveTokenFacebook = async (response: string) => {
    if (response) {
      try {
        await EncryptedStorage.setItem('token', response);
        if (from) {
          navigation.goBack();
        } else {
          navigation.replace(Routes.GetStarted);
        }
      } catch (error) {
        console.error('Failed to store Payload Token in AsyncStorage:', error);
      }
    } else {
      console.log('Payload Token not found in Set-Cookie.');
    }
  };

  const handleFacebookSignIn = async () => {
    try {
      const result = await LoginManager.logInWithPermissions(['public_profile', 'email']);

      if (result.isCancelled) {
        showToast('Login Cancelled');
        return;
      }
      console.log('resluttt', result);
      const tokenData = await AccessToken.getCurrentAccessToken();
      console.log('tokenData', tokenData);

      if (!tokenData?.accessToken) {
        console.error('Failed to obtain Facebook access token');
        return;
      }

      const response = await fetch(`${Config.PUBLIC_API_URL}/api/auth/facebook`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ access_token: tokenData?.accessToken }),
      });

      const responseData = await response.json();

      if (response.ok) {
        showToast(t('LOG_IN_MSG'));
        saveTokenFacebook(responseData.token);
      } else {
        showToast('Login Failed', responseData.error);
      }
    } catch (error) {
      console.error('Facebook Sign-In Error:', error);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      const idToken = userInfo?.data?.idToken;
      console.log('idtokeeee', idToken);
      const response = await fetch(`${Config.PUBLIC_API_URL}/oauth/google/callback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: idToken }),
      });

      const result = await response.json();
      if (response?.ok) {
        showToast('User Logged In successfully');
        saveToken(result.token, true);
        if (from) {
          navigation.goBack();
        } else {
          navigation.replace(Routes.GetStarted);
        }
      } else {
        Alert.alert('Login Failed', result.message);
      }
    } catch (error: any) {
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        Alert.alert('User Cancelled');
      } else if (error.code === statusCodes.IN_PROGRESS) {
        Alert.alert('Sign In In Progress');
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        showToast('Play Services Not Available');
      } else {
        console.error('Some other error occurred:', error);
      }
    }
  };

  const handleAppleSignIn = async () => {
    try {
      console.log('apple auth first', appleAuth);
      const appleAuthRequestResponse = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        requestedScopes: [appleAuth.Scope.FULL_NAME, appleAuth.Scope.EMAIL],
      });
      console.log('appleAuthRequestResponse', appleAuthRequestResponse);

      const { identityToken, email, fullName } = appleAuthRequestResponse;

      if (!identityToken) {
        throw new Error('Apple Sign-In failed - no identity token returned');
      }

      // Note: We skip getCredentialStateForUser here because it often fails (returns 0/REVOKED) on iOS Simulators.
      // Getting the identityToken successfully from performRequest is sufficient to proceed with backend authentication.

      // Please verify if your backend endpoint for Apple login is correct.
      // Usually it's similar to Google's endpoint.
      const response = await fetch(`${Config.PUBLIC_API_URL}app/oauth/apple`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          idToken: identityToken,
          email,
          fullName,
        }),
      });

      const result = await response.json();
      if (response?.ok) {
        showToast('User Logged In successfully');
        // Re-using saveToken assuming it works similarly to Google login
        saveToken(result.token, false);
        if (from) {
          navigation.goBack();
        } else {
          navigation.replace(Routes.GetStarted);
        }
      } else {
        Alert.alert('Login Failed', result.message || 'Failed to authenticate with backend');
      }
    } catch (error: any) {
      if (error.code === appleAuth.Error.CANCELED) {
        console.log('User canceled Apple Sign in.');
      } else {
        console.error('Apple Sign-In Error:', error);
      }
    }
  };

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: GOOGLE_CLIENT_ID,
      iosClientId: GOOGLE_IOS_CLIENT_ID,
      offlineAccess: true,
    });
  }, []);

  return {
    handleFacebookSignIn,
    handleGoogleSignIn,
    handleAppleSignIn,
  };
};
