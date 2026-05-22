import { Text, View, StyleProp, ViewStyle } from 'react-native';
import Scroll from '@src/components/bottomNavigation/ScrollViewWithBottomTab';
import { vs } from '@src/utils/scale';
import { Routes } from '@src/route';
import DFooter from '@src/components/dFooter';
import {
  PrimaryButton,
  ProfileHeaderCard,
  ProfileImageSection,
  ProfileInputBox,
  ProfileOptionsMenu,
  ProfileSkeleton,
} from '../../components';
import BookMarks from '../bookmarks';
import LinearGradient from 'react-native-linear-gradient';
import { DeleteIcon, LogoutIcon, MyProfileIcon, SavedIcon } from '../../assets';
import { useStyles } from './useStyles';
import { useProfile } from './useProfile';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

const Profile = () => {
  const {
    user,
    formError,
    selectedOption,
    setSelectedOption,
    dark,
    formik,
    selectImageFromGallery,
    handleUserUpdate,
    handleDelete,
    logout,
  } = useProfile();

  const styles = useStyles();
  const { t } = useTranslation();

  const PROFILE_OPTIONS = [
    {
      label: t('MY_PROFILE'),
      icon: <MyProfileIcon height={vs(16)} width={vs(16)} />,
      onPress: (): void => setSelectedOption('My Profile'),
    },
    {
      label: t('SAVED_NEWS'),
      icon: <SavedIcon height={vs(16)} width={vs(16)} />,
      onPress: (): void => setSelectedOption('Saved News'),
    },
    {
      label: t('DLT_ACC'),
      icon: <DeleteIcon height={vs(16)} width={vs(16)} />,
      onPress: handleDelete,
    },
    {
      label: t('LOG_OUT'),
      icon: <LogoutIcon height={vs(16)} width={vs(16)} />,
      onPress: logout,
    },
  ];

  if (!user) {
    return (
      <SafeAreaView style={styles.mainContainer}>
        <Scroll homeHeader screenName={Routes.Profile}>
          <ProfileSkeleton />
        </Scroll>
      </SafeAreaView>
    );
  }

  const buttonStyle: StyleProp<ViewStyle> = {
    backgroundColor: formik.isValid ? '#0087CD' : '#FF8082',
    width: '55%',
    height: vs(40),
    alignSelf: 'flex-end',
  };

  const gradientColors = dark ? ['#101010', '#2F2F2F'] : ['#F1F1F1', '#FFFFFF'];

  const selectedOptionLabel = PROFILE_OPTIONS[0].label; // 'My Profile'

  return (
    <SafeAreaView style={styles.mainContainer}>
      <Scroll homeHeader screenName={Routes.Profile} enableKeyboardAware>
        <View style={styles.container}>
          <View style={[styles.profileCard]}>
            <ProfileHeaderCard
              profilePic={formik.values.avatar?.uri}
              fullName={user?.fullName}
              email={user?.email}
            />
            <LinearGradient colors={gradientColors} style={styles.gradientContainer}>
              <ProfileOptionsMenu options={PROFILE_OPTIONS} selectedOption={selectedOption} />
            </LinearGradient>
          </View>
          {selectedOption === selectedOptionLabel ? (
            <LinearGradient colors={gradientColors} style={styles.inputGradientContainer}>
              <View style={styles.detailsContainer}>
                <ProfileImageSection
                  profilePic={formik.values.avatar?.uri}
                  onChangePress={selectImageFromGallery}
                  onRemovePress={() => {
                    formik.setFieldValue('avatar', formik.initialValues.avatar);
                  }}
                />
                <ProfileInputBox
                  label={t('FULL_NAME')}
                  fieldName="fullName"
                  placeholder={t('ENTER_FULL_NAME')}
                  formik={formik}
                  required={true}
                />
                <ProfileInputBox
                  label={t('EMAIL')}
                  fieldName="email"
                  placeholder={t('ENTER_EMAIL')}
                  formik={formik}
                  required={true}
                />
                <ProfileInputBox
                  label={t('PHONE_NUM')}
                  fieldName="phoneNumber"
                  placeholder={t('ENTER_PHONE_NUM')}
                  formik={formik}
                  required={true}
                />
                <ProfileInputBox
                  label={t('COUNTRY')}
                  fieldName="country"
                  placeholder={t('ENTER_COUNTRY')}
                  formik={formik}
                />
                <ProfileInputBox
                  label={t('STATE')}
                  fieldName="state"
                  placeholder={t('ENTER_STATE')}
                  formik={formik}
                />
                <ProfileInputBox
                  label={t('CITY')}
                  fieldName="city"
                  placeholder={t('ENTER_CITY')}
                  formik={formik}
                />
                <PrimaryButton
                  label={t('UPDATE')}
                  onPress={handleUserUpdate}
                  isLoading={formik.isSubmitting}
                  containerStyle={buttonStyle}
                />
                {formError && <Text style={styles.errMsg}>{formError}</Text>}
              </View>
            </LinearGradient>
          ) : (
            <BookMarks />
          )}
        </View>
        <DFooter />
      </Scroll>
    </SafeAreaView>
  );
};

export default Profile;
