import { Image, Pressable, Text, View } from 'react-native';
import { useStyles } from './useSocialLoginStyles';
import { useSocialLogin } from './useSocialLogin';
import { useTranslation } from 'react-i18next';
import { GoogleImg, FacebookImg } from '@src/assets';
import { AppleButton } from '@invertase/react-native-apple-authentication';
import { isIOS } from '@src/utils';

const SocialLogin = () => {
  const { t } = useTranslation();
  const styles = useStyles();
  const { handleFacebookSignIn, handleGoogleSignIn, handleAppleSignIn } = useSocialLogin();

  return (
    <View style={styles.container}>
      <View style={styles.socialBtnContainer}>
        <Pressable style={styles.socialBtn} onPress={handleFacebookSignIn}>
          <Image source={FacebookImg} style={styles.socialLogo} />
          <Text style={[styles.socialTxt]}>Facebook</Text>
        </Pressable>
        <Pressable style={styles.socialBtn} onPress={handleGoogleSignIn}>
          <Image source={GoogleImg} style={styles.socialLogo} />
          <Text style={[styles.socialTxt]}>Google</Text>
        </Pressable>
        {isIOS && (
          <AppleButton
            buttonStyle={AppleButton.Style.WHITE}
            buttonType={AppleButton.Type.SIGN_IN}
            style={styles.socialBtn}
            onPress={handleAppleSignIn}
          />
        )}
        <View style={styles.dividerContainer}>
          <View style={styles.divider} />
          <Text style={styles.dividerText}>{t('OR_CONTINUE_WITH')}</Text>
          <View style={styles.divider} />
        </View>
      </View>
    </View>
  );
};
export default SocialLogin;
