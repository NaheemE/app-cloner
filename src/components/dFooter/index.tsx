import { Image, Pressable, Text, TouchableOpacity, View } from 'react-native';
import { useStyles } from './useStyles';
import PsWhiteLogo from '@assets/icons/PSWhiteLogo.svg';
import { inAppBrowser, vs } from '@src/utils';
import { useFooter } from './useFooter';
import { useNavigation } from '@react-navigation/native';
import { NavigationProp } from '@src/types';
import { Routes } from '@src/route';
import { useTranslation } from 'react-i18next';
const fc = require('@src/assets/imgs/fc-logo.png');

const DFooter = () => {
  const styles = useStyles();
  const navigation = useNavigation<NavigationProp>();
  const { t } = useTranslation();
  const { footerData, socialLinksData, selectedLanguage } = useFooter();

  return (
    <View>
      <View style={styles.container}>
        <PsWhiteLogo width={vs(120)} height={vs(60)} />
        <View style={styles.logoWrapper}>
          {socialLinksData?.map((item, index) => {
            return (
              <TouchableOpacity
                key={index}
                onPress={item.onPress}
                activeOpacity={0.7}
                style={styles.logoBtn}
              >
                {item.icon}
              </TouchableOpacity>
            );
          })}
        </View>
        <View style={styles.categoriesWrapper}>
          {footerData?.categories?.map((item) => {
            return (
              <Text
                onPress={() =>
                  navigation.navigate(Routes.Category, {
                    slug: item?.slug,
                    title: item.name,
                  })
                }
                style={styles.categoryText}
              >
                {item?.name}
              </Text>
            );
          })}
        </View>
      </View>
      <View style={styles.bottomContainer}>
        <View style={{ flexDirection: 'row', columnGap: vs(5) }}>
          <Text style={styles.secondaryText}>{t('DEVELOPED_BY')}</Text>
          <Pressable onPress={() => inAppBrowser('https://faircodetech.com/')}>
            <Image source={fc} style={{ height: vs(15), width: vs(60) }} />
          </Pressable>
        </View>
        <View style={{ flexDirection: 'row', columnGap: vs(20), marginVertical: vs(10) }}>
          <Text
            style={styles.secondaryText}
            onPress={() =>
              inAppBrowser(`https:/frontdevprajasakti.faircode.co/${selectedLanguage}-IN/about`)
            }
          >
            {t('ABOUT_US')}
          </Text>
          <Text
            style={styles.secondaryText}
            onPress={() => navigation.navigate(Routes.TermsCondition)}
          >
            {t('TERMS_OF_USE')}
          </Text>
          <Text
            style={styles.secondaryText}
            onPress={() => navigation.navigate(Routes.PrivacyPolicy)}
          >
            {t('PRIVACY_POLICY')}
          </Text>
        </View>
        <Text style={styles.secondaryText}>
          2026 &copy; {`${t('PRAJASAKTI')}. ${t('RIGHTS_RESERVED')}.`}
        </Text>
      </View>
    </View>
  );
};

export default DFooter;
