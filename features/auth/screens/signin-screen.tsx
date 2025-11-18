'use client';

import React from 'react';
import AdminSignin from '../components/signin';

const SigninScreen = () => {
  return (
    <div className='flex items-center justify-center px-6 py-8 lg:px-8 min-h-screen lg:min-h-auto'>
      <div className='w-full max-w-md'>
        <AdminSignin />
      </div>
    </div>
  );
};

export default SigninScreen;
