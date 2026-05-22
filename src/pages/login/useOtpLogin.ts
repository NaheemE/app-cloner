import { FormikProps } from 'formik';

interface FormValues {
  phoneNumber: string;
}

export const useOtpLogin = (formik: FormikProps<FormValues>, loading: boolean) => {
  // Logic is handled by parent or minimal
  return {
    // any local handlers if needed
  };
};
