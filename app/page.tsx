import type { Metadata } from "next";
import { LoginForm } from "./login/login-form";

export const metadata: Metadata = {
  title: "সাইন ইন — সঞ্চয়",
};

export default function LoginPage() {
  return <LoginForm />;
}
