import { createFileRoute } from "@tanstack/react-router";
import { AdminApp } from "@/components/admin/AdminApp";

export const Route = createFileRoute("/admin/")({
  validateSearch: (search: Record<string, unknown>): { m?: string } => {
    const m = search["m"];
    return typeof m === "string" && m ? { m } : {};
  },
  head: () => ({ meta: [{ title: "Admin Dashboard | Police Academy" }, { name: "robots", content: "noindex" }] }),
  component: AdminPage,
});

function AdminPage() {
  const { m } = Route.useSearch();
  const navigate = Route.useNavigate();
  return <AdminApp module={m ?? "dashboard"} onModule={(next) => void navigate({ to: ".", search: next === "dashboard" ? {} : { m: next } })} />;
}
