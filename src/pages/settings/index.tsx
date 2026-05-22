import { View, Text, ScrollView, TouchableOpacity, Pressable } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { CustomSwitch } from '@src/components/common/CustomSwitch';
import { useSettings } from './useSettings';
import { useStyles } from './useStyles';
import { useTheme } from '@react-navigation/native';
import { s } from '@src/utils/scale';

import { LanguageModal } from './LanguageModal';
import { Colors } from '@src/utils';

const Settings = () => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { settingsData, isLanguageModalVisible, setIsLanguageModalVisible } = useSettings();

  const renderItem = (item: any) => {
    return (
      <View key={item.id} style={styles.itemContainer}>
        <Pressable style={styles.itemTextContainer} onPress={item.onPress}>
          <Text style={styles.itemTitle}>{item.title}</Text>
          {item.subtitle && <Text style={styles.itemSubtitle}>{item.subtitle}</Text>}
        </Pressable>

        {item.type === 'toggle' && (
          <CustomSwitch
            value={item.value}
            onValueChange={item.onValueChange}
            activeColor={Colors.black}
          />
        )}

        {item.type === 'link' && (
          <TouchableOpacity onPress={item.onPress}>
            <Ionicons name="chevron-forward" size={s(20)} color={colors.text} />
          </TouchableOpacity>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        {settingsData.map((section, index) => (
          <View key={index} style={{ marginBottom: 10 }}>
            <Text style={styles.sectionHeader}>{section.title}</Text>
            {section.data.map((item) => renderItem(item))}
          </View>
        ))}
      </ScrollView>
      <LanguageModal
        visible={isLanguageModalVisible}
        onClose={() => setIsLanguageModalVisible(false)}
      />
    </View>
  );
};

export default Settings;
