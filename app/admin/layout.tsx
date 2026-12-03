
import AdminLogoutButton from "@/components/admin/AdminLogoutButton";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AdminLogoutButton />

      <AdminSidebar />

      <main className="min-h-screen bg-[#F4F1EC] md:pl-[245px]">
        {children}
      </main>
    </>
  );
}
