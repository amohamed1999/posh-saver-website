import { protectedRoute } from "@/actions/utils";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  await protectedRoute();
  return <>{children}</>;
}
