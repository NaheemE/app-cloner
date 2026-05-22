import { fetchFooterData, fetchSocialsData } from '@src/services';
import { useAppSelector } from '@src/slice';
import { inAppBrowser, vs } from '@src/utils';
import Entypoicons from 'react-native-vector-icons/Entypo';
import Zocialicons from 'react-native-vector-icons/Zocial';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Linking } from 'react-native';
import { useQuery } from '@tanstack/react-query';

export const useFooter = () => {
  const { selectedLanguage } = useAppSelector((store) => store.language);

  const { data: footerData } = useQuery({
    queryKey: ['footerData', selectedLanguage],
    queryFn: () => fetchFooterData(selectedLanguage),
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });
  const { data: socialsData } = useQuery({
    queryKey: ['socialsData', selectedLanguage],
    queryFn: () => fetchSocialsData(selectedLanguage),
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });

  const socialLinksData = [
    {
      onPress: () => {
        inAppBrowser(socialsData?.['youtube'] ?? '');
      },
      icon: <FontAwesome6 name="youtube" size={vs(14)} color={'white'} />,
    },
    {
      onPress: () => {
        inAppBrowser(socialsData?.['whatsapp'] ?? '');
      },
      icon: <FontAwesome6 name="whatsapp" size={vs(14)} color={'white'} />,
    },
    // {
    //   onPress: () => {
    //     inAppBrowser(socialsData?.['linkedin'] ?? '');
    //   },
    //   icon: <Entypoicons name="linkedin" size={vs(14)} color={'white'} />,
    // },
    // {
    //   onPress: () => {
    //     Linking.openURL(`tel:${socialsData?.['phoneNumber']} `).catch((err) => {
    //       console.error('Phone  error:', err);
    //     });
    //   },
    //   icon: <Ionicons name="globe-outline" size={vs(15)} color={'white'} />,
    // },
    {
      onPress: () => {
        inAppBrowser(socialsData?.['twitter'] ?? '');
      },
      icon: <FontAwesome6 name="x-twitter" size={vs(14)} color={'white'} />,
    },
    {
      onPress: () => {
        inAppBrowser(socialsData?.['facebook'] ?? '');
      },
      icon: <Zocialicons name="facebook" size={vs(14)} color={'white'} />,
    },
    // {
    //   onPress: () => {
    //     Linking.openURL(`mailto:${socialsData?.['email']} `).catch((err) => {
    //       console.error('Email  error:', err);
    //     });
    //   },
    //   icon: <Ionicons name="mail-outline" size={vs(15)} color={'white'} />,
    // },
    // {
    //   onPress: () => {
    //     inAppBrowser(socialsData?.['instagram'] ?? '');
    //   },
    //   icon: <Entypoicons name="instagram" size={vs(13)} color={'white'} />,
    // },
  ];

  return { footerData, socialsData, socialLinksData, selectedLanguage };
};
