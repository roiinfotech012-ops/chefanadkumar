import AdminDashboard from "@/components/admin/AdminDashboard";
import { constructMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = constructMetadata({
  title: "Admin Panel | Chef Anand Kumar",
  description: "Manage all homepage sections, images, and inquiries.",
  path: "/admin",
});

export default function AdminPage() {
  return <AdminDashboard />;
}
