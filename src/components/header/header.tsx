import { useNavigation, useTheme, DrawerActions } from '@react-navigation/native';
import { useRef, useState } from 'react';
import { Animated, Image, Pressable, Text, TouchableOpacity, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { s, vs } from '@utils/scale';
import { Routes } from '@src/route';
import { resetToHome } from '@navigation/main';
import { useAppSelector, useAppDispatch } from '@slice/store';
import { setLanguage } from '@slice/language.slice.ts';
import { useStyles } from './useStyles';
import MenuBlack from '@assets/icons/menuBlack.svg';
import Notification from '@assets/icons/notification.svg';
import { CustomTheme } from '@utils/theme';
import { inAppBrowser } from '@utils/inAppBrowser';
import SocialShareDropDown from '../socialShareDropdown';
import { useTranslation } from 'react-i18next';
const PLogo = require('@assets/imgs/prajasakthi.png');

export const handleInAppBrowser = async (lng: string) => {
  try {
    const url = `https://frontdevprajasakti.faircode.co/${lng}-IN/epaper`;
    inAppBrowser(url);
  } catch (error) {
    console.log(' in  app error ', error);
  }
};

const Header: React.FC<{
  back?: boolean;
  actions?: boolean;
}> = ({ back, actions }) => {
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  const [show, setShow] = useState(false);
  const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const { navigate, goBack, canGoBack } = navigation;
  const { colors } = useTheme() as CustomTheme;
  const selectedLanguage = useAppSelector((state) => state.language.selectedLanguage);
  const dispatch = useAppDispatch();
  const styles = useStyles();

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePress = (e: any) => {
    const { pageX, pageY } = e.nativeEvent;
    setPosition({ x: pageX, y: pageY });
    setShow(true);
  };

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.9,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={[styles.header, { backgroundColor: colors.background }]}>
      <View style={styles.headerLeft}>
        <View style={styles.leftContainer}>
          {back ? (
            <Ionicons
              name="arrow-back"
              color={colors.primary}
              size={s(25)}
              style={styles.backIcon}
              onPress={() => {
                if (canGoBack()) {
                  goBack();
                } else {
                  // console.log('cannot go back', route.name)
                  resetToHome();
                }
              }}
            />
          ) : (
            <Pressable
              onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
              style={styles.menuButton}
            >
              <MenuBlack width={vs(25)} height={vs(25)} color={colors.text} />
            </Pressable>
          )}
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <Pressable
              onPress={() => navigate(Routes.GetStarted)}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              style={{ paddingLeft: vs(10) }}
            >
              <Image
                source={PLogo}
                style={{ height: vs(35), width: vs(100), resizeMode: 'contain' }}
              />
            </Pressable>
          </Animated.View>
        </View>

        {actions ? (
          <View style={styles.iconsHolder}>
            <Pressable onPress={() => navigate('Search')}>
              <Ionicons name="search-outline" color={colors.primary} size={s(25)} />
            </Pressable>
            <TouchableOpacity
              onPress={handlePress}
              hitSlop={{ left: 10, right: 10, top: 10, bottom: 10 }}
            >
              <Ionicons name={'share-social'} size={vs(20)} color={colors.text} />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.iconsHolder}>
            <Pressable
              onPress={() => handleInAppBrowser(selectedLanguage)}
              style={{
                borderWidth: 1,
                borderColor: colors.primaryBlue,
                borderRadius: vs(8),
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: s(6),
                height: vs(30),
                paddingHorizontal: vs(10),
              }}
            >
              <Text style={{ ...styles.lngText, fontSize: vs(13), lineHeight: vs(15) }}>
                {t('E_PAPER')}
              </Text>
              <Ionicons name="newspaper-outline" size={vs(14)} color={colors.text} />
            </Pressable>
            <Pressable onPress={() => navigate('Search')}>
              <Ionicons name="search-outline" color={colors.primary} size={s(25)} />
            </Pressable>
            {/* <Pressable onPress={() => navigate('Notifications')}>
              <Notification color={iconColor} />
            </Pressable> */}
          </View>
        )}
      </View>
      {/* {!actions && (
        <View style={styles.lngContainer}>
          <Pressable
            style={{
              borderBottomWidth: 1.5,
              borderColor: selectedLanguage === 'te' ? colors.text : colors.background,
            }}
            onPress={() => {
              dispatch(setLanguage('te'));
              navigate(Routes.GetStarted);
            }}
          >
            <Text style={{ ...styles.lngText, color: colors.text }}>{t('TELUGU')}</Text>
          </Pressable>
          <View style={styles.vLine} />
          <Pressable
            style={{
              borderBottomWidth: 1.5,
              borderColor: selectedLanguage === 'en' ? colors.text : colors.background,
            }}
            onPress={() => {
              dispatch(setLanguage('en'));
              navigate(Routes.GetStarted);
            }}
          >
            <Text style={{ ...styles.lngText, color: colors.text }}>english</Text>
          </Pressable>
          <View style={styles.vLine} />
          <Pressable onPress={() => handleInAppBrowser(selectedLanguage)}>
            <Text style={{ ...styles.lngText, color: colors.primaryBlue, fontSize: vs(15) }}>
              {t('E_PAPER')}
            </Text>
          </Pressable>
        </View>
      )} */}
      <SocialShareDropDown show={show} setShow={setShow} position={position} />
    </View>
  );
};

export default Header;
