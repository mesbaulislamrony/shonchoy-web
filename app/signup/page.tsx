import type { Metadata } from "next";
import { SignUpForm } from "./sign-up-form";

export const metadata: Metadata = {
  title: "সাইন আপ — সঞ্চয়",
};

export default function SignUpPage() {
  return <SignUpForm />;
}