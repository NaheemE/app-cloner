import React, { useMemo } from 'react';
import { CustomTheme, vs } from '@src/utils';
import Entypoicons from 'react-native-vector-icons/Entypo';
import Zocialicons from 'react-native-vector-icons/Zocial';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useAppSelector } from '@src/slice/store';
import Config from 'react-native-config';
import Clipboard from '@react-native-clipboard/clipboard';
import showToast from '@src/utils/showToast';
import { Linking } from 'react-native';
import { useTheme } from '@react-navigation/native';

export const useDropDownDataList = (passedArticle?: any) => {
  const { selectedLanguage } = useAppSelector((state) => state.language);
  const { colors } = useTheme() as CustomTheme;
  const activeArticle = useAppSelector((state) => state.activeArticle.article);
  const article = passedArticle || activeArticle;

  const dropDownDataList = useMemo(() => {
    const url = `${Config.PUBLIC_CLIENT_URL}${selectedLanguage}-IN/${article?.categoryId?.slug}/${article?.subCategoryId?.slug}/${article?.slug}`;
    const newsTitle = article?.title;

    const copyToClipboard = () => {
      Clipboard.setString(url);
      showToast('Link copied to clipboard.');
    };

    const shareToFacebook = () => {
      const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        url,
      )}`;
      Linking.openURL(facebookShareUrl).catch((err) => {
        console.error('An error occurred while sharing to Facebook:', err);
      });
    };

    const shareToWhatsApp = () => {
      const wmessage = `${article?.title}\n${url}`;
      const whatsappAppUrl = `whatsapp://send?text=${wmessage}`;
      const whatsappWebUrl = `https://api.whatsapp.com/send?text=${wmessage}`;

      Linking.openURL(whatsappAppUrl).catch((err) => {
        console.error('WhatsApp not installed, redirecting to WhatsApp Web...', err);
        Linking.openURL(whatsappWebUrl).catch((webErr) => {
          console.error('Failed to open WhatsApp Web', webErr);
        });
      });
    };

    const shareToTwitter = () => {
      const twitterUrl = `twitter://post?message=${encodeURIComponent(
        newsTitle,
      )}&url=${encodeURIComponent(`${url}`)}`;
      Linking.openURL(twitterUrl).catch((err) => {
        console.error('An error occurred', err);
        const webTwitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
          newsTitle,
        )}&url=${encodeURIComponent(`${url}`)}`;
        Linking.openURL(webTwitterUrl).catch((webErr) => {
          console.error('Failed to open Twitter in browser', webErr);
        });
      });
    };

    const shareToLinkedIn = () => {
      const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
        url,
      )}`;

      Linking.openURL(linkedInUrl).catch((err) => {
        console.error('LinkedIn share error:', err);
      });
    };

    const shareToEmail = () => {
      const subject = encodeURIComponent('Check this out');
      const body = encodeURIComponent(`I thought you might like this:\n\n${url}`);

      const emailUrl = `mailto:?subject=${subject}&body=${body}`;

      Linking.openURL(emailUrl).catch((err) => {
        console.error('Email share error:', err);
      });
    };

    return [
      {
        title: 'COPY LINK',
        onPress: () => copyToClipboard(),
        icon: <Entypoicons name="link" size={vs(14)} color={colors.category} />,
      },
      {
        title: 'FACEBOOK',
        onPress: () => shareToFacebook(),
        icon: <Zocialicons name="facebook" size={vs(14)} color={colors.category} />,
      },
      // {
      //   title: 'INSTAGRAM',
      //   onPress: () => console.log('INSTAGRAM'),
      //   icon: <Entypoicons name="instagram" size={vs(13)} color="#545454" />,
      // },
      // {
      //   title: 'YOUTUBE',
      //   onPress: () => shareToYoutube(),
      //   icon: <Entypoicons name="youtube" size={vs(14)} color="#545454" />,
      // },
      {
        title: 'X',
        onPress: () => shareToTwitter(),
        icon: <FontAwesome6 name="x-twitter" size={vs(14)} color={colors.category} />,
      },
      {
        title: 'WHATSAPP',
        onPress: () => shareToWhatsApp(),
        icon: <FontAwesome6 name="whatsapp" size={vs(14)} color={colors.category} />,
      },
      {
        title: 'LINKEDIN',
        onPress: () => shareToLinkedIn(),
        icon: <Entypoicons name="linkedin" size={vs(14)} color={colors.category} />,
      },
      {
        title: 'EMAIL',
        onPress: () => shareToEmail(),
        icon: <Ionicons name="mail-outline" size={vs(15)} color={colors.category} />,
      },
    ];
  }, [article, selectedLanguage]);

  return dropDownDataList;
};
