import { redirect } from "next/navigation";

export default function AdminAccountsRedirectPage() {
  redirect("/dashboard/admin-invitations");
}
