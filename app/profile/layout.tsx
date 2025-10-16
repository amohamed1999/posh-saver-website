import { protectedRoute } from "@/actions/utils";
import ProfileSidebar from "@/components/organisms/Profile/ProfileSidebar";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  await protectedRoute();
  return <ProfileSidebar>{children}</ProfileSidebar>;
}
