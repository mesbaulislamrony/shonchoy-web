import type { Metadata } from "next";
import { SignInForm } from "./signin/sign-in-form";

export const metadata: Metadata = {
  title: "লগইন — সঞ্চয়",
};

export default function Home() {
  return <SignInForm />;
}
