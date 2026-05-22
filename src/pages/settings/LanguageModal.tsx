import { useTranslation } from 'react-i18next';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { s } from '@src/utils';
import { useAppDispatch, useAppSelector } from '@src/slice/store';
import { setLanguage } from '@src/slice/language.slice.ts';
import { ModalWrapper } from '@src/components/modalWrapper/index.tsx';
import { LANGUAGES } from '@src/constants/languages.ts';
import { useStyles } from './useLanguageModalStyles';
import { LanguageOption } from './LanguageOption';
interface LanguageModalProps {
  visible: boolean;
  onClose: () => void;
}
export const LanguageModal: React.FC<LanguageModalProps> = ({ visible, onClose }) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const dispatch = useAppDispatch();
  const { isDarkMode } = useAppSelector((state) => state.theme);
  const selectedLanguage = useAppSelector((state) => state.language?.selectedLanguage) || 'en';
  const styles = useStyles();
  const handleLanguageSelect = (code: string) => {
    dispatch(setLanguage(code));
    onClose();
  };
  return (
    <ModalWrapper
      isVisible={visible}
      onClose={onClose}
      containerStyle={styles.overlay}
      animationType="fade"
    >
      <View
        style={[
          styles.container,
          {
            backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF',
          },
        ]}
      >
        <View style={styles.header}>
          <Text
            style={[
              styles.title,
              {
                color: colors.text,
              },
            ]}
          >
            {t('CHOOSE_LANGUAGE')}
          </Text>
          <TouchableOpacity
            onPress={onClose}
            hitSlop={{
              top: 10,
              bottom: 10,
              left: 10,
              right: 10,
            }}
          >
            <Ionicons name="close" size={s(24)} color={colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.listContainer}>
          {LANGUAGES.map((lang, index) => {
            const isSelected = selectedLanguage === lang.code;
            const isLastItem = index === LANGUAGES.length - 1;
            return (
              <LanguageOption
                key={lang.code}
                lang={lang}
                isSelected={isSelected}
                isLastItem={isLastItem}
                isDarkMode={isDarkMode}
                onSelect={handleLanguageSelect}
              />
            );
          })}
        </View>
      </View>
    </ModalWrapper>
  );
};
