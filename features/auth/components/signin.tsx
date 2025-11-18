'use client';
import React, { useState } from 'react';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { AdminLoginForm, AdminLoginFormValidationSchema, getPasswordValidation } from '../utils';
import { AlertCircle, Check, Eye, EyeOff } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { authClient } from '@/lib/service/better-auth/auth-client';
import { signIn } from '@/server';
import { Spinner } from '@/components/ui/spinner';

const initialValues: AdminLoginForm = {
  email: '',
  password: '',
};

const AdminSignin = () => {
  // Hooks
  const router = useRouter();
  const {
    data: session,
    isPending, //loading state
    refetch,
  } = authClient.useSession();

  // States
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (values: AdminLoginForm) => {
    try {
      console.log('consoleCheck');
      const {} = values;
      const { email, password } = values;

      setIsLoading(true);

      const { status, message } = await signIn(email, password, false);

      if (status) {
        toast.success(message || 'Signed in successfully');
        refetch();
        router.push('/');
      } else {
        toast.error(message || 'Failed to sign in');
      }
    } catch (_) {
      toast.error('An unexpected error occurred. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className='space-y-4 sm:space-y-6'>
      <div className='space-y-2 text-center'>
        <p className='heading-text text-2xl sm:text-3xl'>Welcome Back!</p>
        <p className='typography text-sm sm:text-base'>Enter your credentials to login to your account</p>
      </div>
      <Formik initialValues={initialValues} validationSchema={AdminLoginFormValidationSchema} onSubmit={handleSubmit}>
        {({ values }) => {
          const passwordValidation = getPasswordValidation(values.password);

          return (
            <Form className='space-y-4 sm:space-y-5'>
              <div className='grid grid-cols-1 gap-4 sm:gap-5'>
                <div className='space-y-2'>
                  <Label htmlFor='email' className='text-foreground text-sm font-medium sm:text-base'>
                    Email
                  </Label>
                  <Field as={Input} id='email' name='email' placeholder='Enter your email' className='input-field text-sm sm:text-base' />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='password' className='text-foreground text-sm font-medium sm:text-base'>
                    Password
                  </Label>
                  <div className='relative'>
                    <Field
                      as={Input}
                      id='password'
                      name='password'
                      type={showPassword ? 'text' : 'password'}
                      placeholder='Enter your password'
                      className='input-field pr-10 text-sm sm:text-base'
                    />
                    <Button
                      type='button'
                      variant='ghost'
                      size='icon'
                      className='text-muted-foreground hover:text-foreground absolute top-1/2 right-2 h-6 w-6 -translate-y-1/2'
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className='h-4 w-4' /> : <Eye className='h-4 w-4' />}
                    </Button>
                  </div>
                  <ErrorMessage name='password' component='div' className='text-destructive text-xs' />
                </div>
                <div className='flex justify-end'>
                  <Button
                    type='button'
                    className='typography cursor-pointer bg-transparent text-xs text-black shadow-none transition-colors hover:bg-transparent sm:text-sm'
                    onClick={() => {
                      router.push('/forget-password');
                    }}
                  >
                    Forget Password?
                  </Button>
                </div>
                {values.password && (
                  <div className='space-y-2'>
                    <p className='text-foreground text-xs font-medium sm:text-sm'>Password must include:</p>
                    <div className='space-y-1'>
                      <div className='typography flex items-center gap-2 text-xs sm:text-sm'>
                        {passwordValidation.minLength ? (
                          <Check className='h-3 w-3 flex-shrink-0 text-green-600 sm:h-4 sm:w-4' />
                        ) : (
                          <AlertCircle className='text-destructive h-3 w-3 flex-shrink-0 sm:h-4 sm:w-4' />
                        )}
                        <span className={passwordValidation.minLength ? 'text-green-600' : 'text-destructive'}>At least 8 characters</span>
                      </div>
                      <div className='typography flex items-center gap-2 text-xs sm:text-sm'>
                        {passwordValidation.uppercase ? (
                          <Check className='h-3 w-3 flex-shrink-0 text-green-600 sm:h-4 sm:w-4' />
                        ) : (
                          <AlertCircle className='text-destructive h-3 w-3 flex-shrink-0 sm:h-4 sm:w-4' />
                        )}
                        <span className={passwordValidation.uppercase ? 'text-green-600' : 'text-destructive'}>
                          At least 1 uppercase letter (A-Z)
                        </span>
                      </div>
                      <div className='typography flex items-center gap-2 text-xs sm:text-sm'>
                        {passwordValidation.lowercase ? (
                          <Check className='h-3 w-3 flex-shrink-0 text-green-600 sm:h-4 sm:w-4' />
                        ) : (
                          <AlertCircle className='text-destructive h-3 w-3 flex-shrink-0 sm:h-4 sm:w-4' />
                        )}
                        <span className={passwordValidation.lowercase ? 'text-green-600' : 'text-destructive'}>
                          At least 1 lowercase letter (a-z)
                        </span>
                      </div>
                      <div className='typography flex items-center gap-2 text-xs sm:text-sm'>
                        {passwordValidation.number ? (
                          <Check className='h-3 w-3 flex-shrink-0 text-green-600 sm:h-4 sm:w-4' />
                        ) : (
                          <AlertCircle className='text-destructive h-3 w-3 flex-shrink-0 sm:h-4 sm:w-4' />
                        )}
                        <span className={passwordValidation.number ? 'text-green-600' : 'text-destructive'}>At least 1 number (0-9)</span>
                      </div>
                      <div className='flex items-center gap-2 text-xs sm:text-sm'>
                        {passwordValidation.special ? (
                          <Check className='h-3 w-3 flex-shrink-0 text-green-600 sm:h-4 sm:w-4' />
                        ) : (
                          <AlertCircle className='text-destructive h-3 w-3 flex-shrink-0 sm:h-4 sm:w-4' />
                        )}
                        <span className={passwordValidation.special ? 'text-green-600' : 'text-destructive'}>
                          At least 1 special character (!@#$%^&*)
                        </span>
                      </div>
                    </div>
                  </div>
                )}
                <Button
                  type='submit'
                  className='typography hover:bg-primary-foreground hover:text-muted w-full cursor-pointer text-sm text-black sm:text-base'
                >
                  {isLoading ? <Spinner /> : 'Submit'}
                </Button>
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default AdminSignin;
