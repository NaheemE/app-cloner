import React from 'react';
import { Image, Pressable, StatusBar, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '@src/components/button';
import { useTheme } from '@react-navigation/native';
import { LANGUAGES } from '@src/constants/languages.ts';
import { useStyles } from './useStyles';
import { useChangeLanguage } from './useChangeLanguage';

const LOGO = require('@src/assets/imgs/prajasakthi.png');

const ChangeLanguage = () => {
  const { pendingLanguage, setPendingLanguage, onContinue } = useChangeLanguage();
  const styles = useStyles();
  const { colors } = useTheme();

  // const { isDarkMode } = useAppSelector((state) => state.theme);
  const isDarkMode = false;

  return (
    <SafeAreaView style={[styles.container]}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      <View style={styles.content}>
        <Image source={LOGO} style={styles.logo} resizeMode="contain" />
        <View style={styles.topBlock}>
          <Text style={styles.title}>Choose Your Language</Text>
          <Text style={styles.subtitle}>You Can Change It Back Anytime</Text>
        </View>

        <View style={styles.options}>
          {LANGUAGES.map((opt) => {
            const active = pendingLanguage === opt.code;
            return (
              <Pressable
                key={opt.code}
                onPress={() => setPendingLanguage(opt.code)}
                style={[styles.option, active ? styles.optionActive : styles.optionInactive]}
              >
                <Text style={[styles.optionText, active ? styles.optionTextActive : null]}>
                  {opt.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <PrimaryButton
          isLoading={false}
          onPress={onContinue}
          label="Continue"
          containerStyle={styles.continueBtn}
        />
      </View>
    </SafeAreaView>
  );
};

export default ChangeLanguage;
