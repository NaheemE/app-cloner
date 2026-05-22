import React from 'react';
import { TextInput, TextInputProps, View, Text } from 'react-native';
import { FormikProps } from 'formik';
import { useProfileInputBoxStyles } from './useStyles';

interface ProfileInputBoxProps extends Omit<TextInputProps, 'onChangeText' | 'value' | 'onBlur'> {
  label?: string;
  fieldName: string;
  formik: FormikProps<any>;
  required?: boolean;
  textColor?: string;
}

export const ProfileInputBox: React.FC<ProfileInputBoxProps> = ({
  label,
  fieldName,
  formik,

  required = false,
  ...props
}) => {
  const { styles, subCategoryColor } = useProfileInputBoxStyles();
  return (
    <View style={styles.fieldContainer}>
      {label && (
        <Text style={styles.label}>
          {label} {required && '*'}
        </Text>
      )}
      <TextInput
        style={[styles.input, styles.inputActive]}
        onChangeText={formik.handleChange(fieldName)}
        value={formik.values[fieldName]}
        onBlur={formik.handleBlur(fieldName)}
        placeholderTextColor={subCategoryColor}
        {...props}
      />
      {formik.touched[fieldName] && formik.errors[fieldName] && (
        <Text style={styles.errorText}>{formik.errors[fieldName]?.toString()}</Text>
      )}
    </View>
  );
};
