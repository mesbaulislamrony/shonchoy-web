import type { Metadata } from "next";
import { SignInForm } from "./sign-in-form";

export const metadata: Metadata = {
  title: "লগইন — সঞ্চয়",
};

export default function LoginPage() {
  return <SignInForm />;
}
