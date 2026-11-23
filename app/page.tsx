import type { Metadata } from 'next';
import { LoginForm } from './login/login-form';
import AuthLayout from './auth-layout';

export const metadata: Metadata = {
  title: 'সাইন ইন — সঞ্চয়',
};

export default function LoginPage() {
  return (
    <AuthLayout>
      <LoginForm />
    </AuthLayout>
  );
}
