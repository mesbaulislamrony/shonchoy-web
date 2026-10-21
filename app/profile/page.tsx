import type { Metadata } from "next";
import { ProfileContent } from "./profile-content";

export const metadata: Metadata = {
  title: "প্রোফাইল — সঞ্চয়",
};

export default function ProfilePage() {
  return <ProfileContent />;
}
