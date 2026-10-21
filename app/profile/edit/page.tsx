import type { Metadata } from "next";
import { EditProfileContent } from "./edit-profile-content";

export const metadata: Metadata = {
  title: "প্রোফাইল সম্পাদনা — সঞ্চয়",
};

export default function EditProfilePage() {
  return <EditProfileContent />;
}
