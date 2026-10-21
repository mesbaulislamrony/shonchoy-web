import type { Metadata } from "next";
import { SignInForm } from "./login/sign-in-form";

export const metadata: Metadata = {
  title: "লগইন — সঞ্চয়",
};

export default function Home() {
  return <SignInForm />;
}
