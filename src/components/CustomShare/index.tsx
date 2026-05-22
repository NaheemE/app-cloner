import { useTranslation } from 'react-i18next';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Share from 'react-native-share';
import { s } from '@utils/scale';
import { Config } from 'react-native-config';
import { useStyles } from './useStyles';
export function CustomShare({
  slug,
  title,
  path,
  shareText,
  color,
}: {
  slug: any;
  title: string;
  path: string;
  shareText: boolean;
  color: string;
}) {
  const { t } = useTranslation();
  const styles = useStyles(color);
  const handleShare = () => {
    const options = {
      message: title,
      url: `${Config.PUBLIC_CLIENT_URL}/${path}`,
    };
    Share.open(options)
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        err && console.log(err);
      });
  };
  return (
    <TouchableOpacity onPress={() => handleShare()} style={styles.shareButtonContainer}>
      <FontAwesome6 name="share" color={color} size={s(18)} />
      {shareText && <Text style={styles.shareText}>{t('SHARE')}</Text>}
    </TouchableOpacity>
  );
}
