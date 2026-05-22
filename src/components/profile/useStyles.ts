import { StyleSheet } from 'react-native';
import { vs, s } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useProfileHeaderCardStyles = () => {
  const nameColor = '#FFFFFF';
  const emailColor = '#FFFFFF';

  const styles = StyleSheet.create({
    headerContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      padding: vs(15),
      gap: vs(8),
    },
    profileImage: {
      width: vs(56),
      height: vs(56),
      borderRadius: vs(50),
      resizeMode: 'cover',
    },
    infoRow: {
      flexDirection: 'row',
      gap: vs(5),
      justifyContent: 'center',
      alignItems: 'center',
    },
    name: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      lineHeight: vs(18),
      marginTop: vs(2),
      color: nameColor,
    },
    email: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      lineHeight: vs(18),
      marginTop: vs(-2),
      color: emailColor,
    },
  });

  return { styles, colors: { nameColor, emailColor } };
};

export const useProfileImageSectionStyles = () => {
  const { colors } = useTheme() as CustomTheme;
  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      gap: vs(15),
    },
    profileImage: {
      width: vs(80),
      height: vs(80),
      borderRadius: vs(50),
      resizeMode: 'cover',
    },
    infoContainer: {
      flex: 1,
      gap: vs(8),
    },
    buttonContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: vs(5),
    },
    changeButton: {
      backgroundColor: '#B3B7BE',
      paddingHorizontal: vs(10),
      paddingVertical: vs(4),
      borderRadius: 3,
    },
    changeButtonText: {
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      lineHeight: vs(16),
      color: '#000',
      fontSize: vs(12),
    },
    removeButton: {
      paddingHorizontal: vs(10),
      paddingVertical: vs(3),
      borderRadius: 5,
    },
    removeButtonText: {
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      lineHeight: vs(16),
      fontSize: vs(12),
      color: colors.text,
    },
    helperText: {
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      lineHeight: vs(16),
      fontSize: vs(11),
      flex: 1,
      color: colors.text,
    },
  });
};

export const useProfileInputBoxStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  const styles = StyleSheet.create({
    fieldContainer: {
      width: '100%',
      gap: vs(5),
    },
    label: {
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      fontSize: vs(14),
      color: colors.text,
      padding: vs(1),
    },
    input: {
      borderWidth: 1,
      borderColor: '#DBDBDB',
      borderRadius: s(6),
      width: '100%',
      height: 50,
      paddingHorizontal: vs(20),
      backgroundColor: '#ffffff',
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
    },
    inputActive: {
      color: colors.text,
      backgroundColor: colors.invertedText,
      borderColor: colors.profileBorder,
    },
    errorText: {
      color: '#0087CD',
      alignSelf: 'flex-start',
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      marginTop: vs(5),
    },
  });
  return { styles, subCategoryColor: colors.subCategory };
};

export const useProfileOptionsMenuStyles = () => {
  return StyleSheet.create({
    container: {
      // paddingVertical: vs(10),
    },
    optionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: vs(15),
      paddingVertical: vs(12),
      paddingHorizontal: vs(20),
    },
    iconContainer: {
      height: vs(30),
      width: vs(30),
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 20,
      backgroundColor: '#EEEEEE',
    },
    optionText: {
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    divider: {
      width: '100%',
      height: 1,
      backgroundColor: '#E5E7EB',
    },
  });
};

export const useProfileSkeletonStyles = () => {
  const { colors } = useTheme() as CustomTheme;
  return StyleSheet.create({
    animatedBlock: {
      backgroundColor: colors.border,
    },
    container: {
      flex: 1,
      alignItems: 'center',
      paddingTop: 20,
      paddingHorizontal: vs(20),
      width: '100%',
    },
    profileCard: {
      width: '100%',
      borderRadius: 8,
      overflow: 'hidden',
      marginBottom: vs(30),
      padding: vs(15),
      backgroundColor: colors.card,
    },
    headerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: vs(15),
      padding: vs(10),
    },
    avatarSkeleton: {
      width: vs(56),
      height: vs(56),
      borderRadius: vs(28),
    },
    userInfoSkeleton: {
      marginLeft: vs(15),
      flex: 1,
    },
    textLineSkeleton: {
      height: vs(14),
      borderRadius: vs(4),
      marginVertical: vs(4),
    },
    optionsContainer: {
      paddingHorizontal: vs(10),
    },
    optionItemSkeleton: {
      height: vs(40),
      borderRadius: s(6),
      marginBottom: vs(10),
    },
    detailsContainer: {
      width: '100%',
      padding: vs(20),
      borderRadius: 8,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 10,
      marginBottom: 30,
      backgroundColor: colors.card,
    },
    inputGroupSkeleton: {
      marginBottom: vs(15),
    },
    labelSkeleton: {
      height: vs(12),
      borderRadius: s(4),
      marginBottom: vs(8),
    },
    inputSkeleton: {
      height: vs(40),
      borderRadius: s(6),
      width: '100%',
    },
    buttonSkeleton: {
      alignSelf: 'flex-end',
      width: '55%',
      height: vs(40),
      borderRadius: s(5),
      marginTop: vs(12),
    },
  });
};
