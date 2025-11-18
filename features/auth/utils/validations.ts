import * as Yup from 'yup';

export const AdminLoginFormValidationSchema = Yup.object({
  email: Yup.string().email('Invalid email').required('Business email is required'),
  password: Yup.string()
    .min(8, 'Password must be at least 8 characters')
    .matches(/[A-Z]/, 'Password must contain at least 1 uppercase letter')
    .matches(/[a-z]/, 'Password must contain at least 1 lowercase letter')
    .matches(/[0-9]/, 'Password must contain at least 1 number')
    .matches(/[!@#$%^&*]/, 'Password must contain at least 1 special character')
    .required('Password is required'),
});

export const getPasswordValidation = (password: string) => {
  return {
    minLength: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[!@#$%^&*]/.test(password),
  };
};
