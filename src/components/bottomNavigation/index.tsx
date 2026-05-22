import { useCallback, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { navigate } from '@navigation/main';
import { useFocusEffect } from '@react-navigation/native';
import { getToken } from '@utils/helpers';
import { useStyles } from './useStyles';
import { Routes } from '@src/route';
import { menuItems } from './menuItems';
import { useTranslation } from 'react-i18next';

interface MenuItem {
  name: string;
  icon: React.ReactNode;
  screenName: string;
}

const BottomNavBar = ({
  screenName,
  isPhotoStoryIOS,
}: {
  screenName?: string;
  isPhotoStoryIOS?: boolean;
}) => {
  const styles = useStyles(isPhotoStoryIOS);
  const [selected, setSelected] = useState('Home');
  const { t } = useTranslation();

  const handlePress = async (selectedScreen: string | ((prevState: string) => string)) => {
    if (selectedScreen === Routes.Profile) {
      const user = await getToken();
      if (!user) {
        navigate(Routes.Login);
      } else {
        navigate(selectedScreen);
      }
    } else {
      setSelected(selectedScreen);
      navigate(selectedScreen);
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (!screenName) {
        return;
      }
      setSelected(screenName);
    }, [screenName]),
  );

  const renderMenuItem = (item: MenuItem): React.ReactNode => {
    const isActive = selected === item.screenName;

    return (
      <TouchableOpacity
        key={item.name}
        style={styles.menuItem}
        onPress={() => handlePress(item.screenName)}
        activeOpacity={0.8}
      >
        <View style={[styles.inactiveButton, isActive && styles.activeButton]}>
          {item.icon}
          {isActive && <Text style={styles.activeText}>{t(`${item.name}`)}</Text>}
        </View>
      </TouchableOpacity>
    );
  };

  return <View style={styles.container}>{menuItems.map(renderMenuItem)}</View>;
};

export default BottomNavBar;
