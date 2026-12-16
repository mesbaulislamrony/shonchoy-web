import type { Metadata } from 'next';
import { SignUpForm } from './sign-up-form';
import AuthLayout from '../auth-layout';

export const metadata: Metadata = {
  title: 'সাইন আপ — সঞ্চয়',
};

export default function SignUpPage() {
  return (
    <AuthLayout>
      <SignUpForm />
    </AuthLayout>
  );
}
