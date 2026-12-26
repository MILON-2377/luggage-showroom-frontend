import { redirect } from "next/navigation";

export default function LegacyAdminRolesPage() {
  redirect("/dashboard/roles");
}
