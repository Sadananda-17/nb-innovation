"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FileSpreadsheet,
  LogOut,
  Users,
  Inbox,
  FolderKanban,
  Layers,
  Loader2,
  Trash2,
  Eye,
  EyeOff,
  CheckCircle2,
  Plus,
} from "lucide-react";

const PROJECT_STATUSES = [
  "Enquiry Received",
  "Under Review",
  "Consultation Scheduled",
  "Discussion in Progress",
  "Proposal Shared",
  "Project Approved",
  "Development in Progress",
  "Testing and Evaluation",
  "Completed",
];

interface AdminStats {
  totalEnquiries: number;
  newEnquiries: number;
  activeProjects: number;
  completedProjects: number;
  totalClients: number;
}

interface EnquiryItem {
  id: string;
  name: string;
  email: string;
  mobile: string;
  brandName: string;
  serviceSlug: string;
  categorySlug: string;
  description: string;
  status: string;
  assignedTo: string;
  internalNotes: string;
  createdAt: string;
  user?: { username: string; fullName: string } | null;
  project?: { id: string } | null;
}

interface ProjectItem {
  id: string;
  title: string;
  status: string;
  progressPercent: number;
  assignedStaff: string;
  startDate: string | null;
  expectedFinishDate: string | null;
  client: { fullName: string; username: string; email: string; mobile: string };
}

interface ClientItem {
  id: string;
  fullName: string;
  username: string;
  email: string;
  mobile: string;
  createdAt: string;
  _count: { enquiries: number; projects: number };
}

interface ContentItem {
  id: string;
  title?: string;
  name?: string;
  slug?: string;
  category?: string;
  published: boolean;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"enquiries" | "projects" | "clients" | "cms">(
    "enquiries"
  );
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [clients, setClients] = useState<ClientItem[]>([]);
  const [services, setServices] = useState<ContentItem[]>([]);
  const [categories, setCategories] = useState<ContentItem[]>([]);
  const [machinery, setMachinery] = useState<ContentItem[]>([]);
  const [testingEquipment, setTestingEquipment] = useState<ContentItem[]>([]);
  const [portfolio, setPortfolio] = useState<ContentItem[]>([]);
  const [gallery, setGallery] = useState<ContentItem[]>([]);

  const [searchQ, setSearchQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [cmsEntity, setCmsEntity] = useState<
    "service" | "category" | "machinery" | "testing" | "portfolio" | "gallery"
  >("gallery");
  const [newGallery, setNewGallery] = useState({
    title: "",
    category: "Lab & Studio",
    imageUrl: "/images/gallery/1.jpeg",
    caption: "",
  });
  const [toast, setToast] = useState("");

  const loadData = async () => {
    const res = await fetch("/api/admin/overview");
    if (res.status === 401 || res.status === 403) {
      router.push("/login");
      return;
    }
    const data = await res.json();
    setStats(data.stats);
    setEnquiries(data.enquiries || []);
    setProjects(data.projects || []);
    setClients(data.clients || []);
    setServices(data.services || []);
    setCategories(data.categories || []);
    setMachinery(data.machinery || []);
    setTestingEquipment(data.testingEquipment || []);
    setPortfolio(data.portfolio || []);
    setGallery(data.gallery || []);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const updateEnquiry = async (
    id: string,
    payload: {
      status?: string;
      internalNotes?: string;
      assignedTo?: string;
      convertToProject?: boolean;
    }
  ) => {
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      showToast("Enquiry updated");
      loadData();
    }
  };

  const updateProject = async (
    id: string,
    payload: { status: string; progressPercent: number; note: string }
  ) => {
    const res = await fetch("/api/admin/projects", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...payload }),
    });
    if (res.ok) {
      showToast("Project updated");
      loadData();
    }
  };

  const togglePublish = async (
    entity: typeof cmsEntity,
    id: string,
    current: boolean
  ) => {
    const res = await fetch("/api/admin/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity, id, data: { published: !current } }),
    });
    if (res.ok) {
      showToast(!current ? "Published" : "Unpublished");
      loadData();
    }
  };

  const deleteContent = async (entity: typeof cmsEntity, id: string) => {
    const res = await fetch(
      `/api/admin/content?entity=${entity}&id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      showToast("Item deleted");
      loadData();
    }
  };

  const addGalleryItem = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entity: "gallery",
        data: { ...newGallery, published: true, order: gallery.length + 1 },
      }),
    });
    if (res.ok) {
      setNewGallery({
        title: "",
        category: "Lab & Studio",
        imageUrl: "/images/gallery/1.jpeg",
        caption: "",
      });
      showToast("Gallery item added");
      loadData();
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  if (loading) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center bg-[#090B0D]">
        <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
      </div>
    );
  }

  const filteredEnquiries = enquiries.filter((e) => {
    const matchStatus = !statusFilter || e.status === statusFilter;
    const q = searchQ.toLowerCase();
    const matchQ =
      !q ||
      e.name.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q) ||
      e.brandName.toLowerCase().includes(q) ||
      e.description.toLowerCase().includes(q);
    return matchStatus && matchQ;
  });

  const activeCmsList: ContentItem[] =
    cmsEntity === "service"
      ? services
      : cmsEntity === "category"
      ? categories
      : cmsEntity === "machinery"
      ? machinery
      : cmsEntity === "testing"
      ? testingEquipment
      : cmsEntity === "portfolio"
      ? portfolio
      : gallery;

  return (
    <div className="bg-[#090B0D] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {toast && (
          <div className="fixed top-20 right-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 text-zinc-950 font-semibold text-xs shadow-xl">
            <CheckCircle2 className="w-4 h-4" />
            <span>{toast}</span>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
              NB INNOVATION Command Center
            </span>
            <h1 className="text-3xl font-bold text-white mt-1">
              Admin Business Management
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/api/admin/export"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs transition-colors"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Export Enquiries Excel (.xlsx)</span>
            </a>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-800 hover:border-zinc-700 text-zinc-300 text-xs"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        {stats && (
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { label: "Total Enquiries", value: stats.totalEnquiries },
              { label: "New Enquiries", value: stats.newEnquiries },
              { label: "Active Projects", value: stats.activeProjects },
              { label: "Completed Projects", value: stats.completedProjects },
              { label: "Registered Clients", value: stats.totalClients },
            ].map((k) => (
              <div
                key={k.label}
                className="p-5 rounded-2xl border border-zinc-800 bg-[#111418]"
              >
                <p className="text-xs text-zinc-400">{k.label}</p>
                <p className="text-2xl font-extrabold text-white mt-1">
                  {k.value}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-zinc-800 pb-3">
          {[
            { id: "enquiries", label: "Enquiries", icon: Inbox },
            { id: "projects", label: "Projects", icon: FolderKanban },
            { id: "clients", label: "Clients", icon: Users },
            { id: "cms", label: "Content CMS", icon: Layers },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id as typeof tab)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  tab === t.id
                    ? "bg-emerald-500 text-zinc-950"
                    : "bg-zinc-900 text-zinc-300 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* ENQUIRIES TAB */}
        {tab === "enquiries" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                placeholder="Search customer name, email, brand, or description..."
                className="flex-1 rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="">All Statuses</option>
                {PROJECT_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-3">
              {filteredEnquiries.length === 0 ? (
                <div className="p-10 rounded-2xl border border-zinc-800 bg-[#111418] text-center space-y-2">
                  <Inbox className="w-8 h-8 text-emerald-400 mx-auto" />
                  <p className="text-sm font-semibold text-white">
                    No enquiries yet
                  </p>
                  <p className="text-xs text-zinc-400">
                    Real customer enquiries submitted from the Contact page will appear here automatically.
                  </p>
                </div>
              ) : (
                filteredEnquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="p-5 rounded-2xl border border-zinc-800 bg-[#111418] space-y-3"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-bold text-white">
                            {enq.name}
                          </h3>
                          {enq.brandName && (
                            <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[11px] font-medium">
                              {enq.brandName}
                            </span>
                          )}
                          <span className="text-xs text-zinc-500">
                            {new Date(enq.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-400 mt-1">
                          {enq.email} &bull; {enq.mobile} &bull; Service:{" "}
                          <span className="text-zinc-200">
                            {enq.serviceSlug || "General"}
                          </span>{" "}
                          &bull; Category:{" "}
                          <span className="text-zinc-200">
                            {enq.categorySlug || "General"}
                          </span>
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={enq.status}
                          onChange={(e) =>
                            updateEnquiry(enq.id, { status: e.target.value })
                          }
                          className="rounded-lg bg-zinc-900 border border-zinc-700 px-2.5 py-1.5 text-xs text-white"
                        >
                          {PROJECT_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                        {enq.user && !enq.project && (
                          <button
                            onClick={() =>
                              updateEnquiry(enq.id, { convertToProject: true })
                            }
                            className="px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold hover:bg-emerald-500/30"
                          >
                            Start Project
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      {enq.description}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* PROJECTS TAB */}
        {tab === "projects" && (
          <div className="space-y-4">
            {projects.map((p) => (
              <div
                key={p.id}
                className="p-5 rounded-2xl border border-zinc-800 bg-[#111418] space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-white">{p.title}</h3>
                    <p className="text-xs text-zinc-400">
                      Client: {p.client.fullName} (@{p.client.username}) &bull;{" "}
                      {p.client.mobile}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={p.status}
                      onChange={(e) =>
                        updateProject(p.id, {
                          status: e.target.value,
                          progressPercent:
                            e.target.value === "Completed" ? 100 : p.progressPercent,
                          note: `Stage updated to ${e.target.value}`,
                        })
                      }
                      className="rounded-lg bg-zinc-900 border border-zinc-700 px-3 py-1.5 text-xs text-white"
                    >
                      {PROJECT_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CLIENTS TAB */}
        {tab === "clients" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {clients.map((c) => (
              <div
                key={c.id}
                className="p-5 rounded-2xl border border-zinc-800 bg-[#111418] space-y-2"
              >
                <h3 className="font-bold text-white">{c.fullName}</h3>
                <p className="text-xs text-emerald-400">@{c.username}</p>
                <p className="text-xs text-zinc-400">{c.email}</p>
                <p className="text-xs text-zinc-400">{c.mobile}</p>
                <div className="pt-2 border-t border-zinc-800 flex justify-between text-xs text-zinc-400">
                  <span>Enquiries: {c._count.enquiries}</span>
                  <span>Projects: {c._count.projects}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CMS CONTENT TAB */}
        {tab === "cms" && (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["gallery", "Gallery"],
                  ["service", "Services"],
                  ["category", "Categories"],
                  ["testing", "Testing Equipment"],
                  ["machinery", "Machinery"],
                  ["portfolio", "Portfolio"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setCmsEntity(key)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold border ${
                    cmsEntity === key
                      ? "bg-emerald-500/15 border-emerald-500 text-emerald-300"
                      : "bg-zinc-900 border-zinc-800 text-zinc-400"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {cmsEntity === "gallery" && (
              <form
                onSubmit={addGalleryItem}
                className="p-5 rounded-2xl border border-zinc-800 bg-[#111418] grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
              >
                <div>
                  <label className="block text-[11px] text-zinc-400 mb-1">
                    Title
                  </label>
                  <input
                    required
                    value={newGallery.title}
                    onChange={(e) =>
                      setNewGallery({ ...newGallery, title: e.target.value })
                    }
                    placeholder="Item title"
                    className="w-full rounded-lg bg-zinc-900 border border-zinc-800 px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-zinc-400 mb-1">
                    Category
                  </label>
                  <select
                    value={newGallery.category}
                    onChange={(e) =>
                      setNewGallery({ ...newGallery, category: e.target.value })
                    }
                    className="w-full rounded-lg bg-zinc-900 border border-zinc-800 px-3 py-2 text-xs text-white"
                  >
                    <option>Lab &amp; Studio</option>
                    <option>FSSAI Compliance</option>
                    <option>Testing Equipment</option>
                    <option>Machinery</option>
                    <option>Food Products</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-zinc-400 mb-1">
                    Image Path / URL
                  </label>
                  <input
                    required
                    value={newGallery.imageUrl}
                    onChange={(e) =>
                      setNewGallery({ ...newGallery, imageUrl: e.target.value })
                    }
                    className="w-full rounded-lg bg-zinc-900 border border-zinc-800 px-3 py-2 text-xs text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 text-zinc-950 font-bold text-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Gallery Item</span>
                </button>
              </form>
            )}

            <div className="space-y-2">
              {activeCmsList.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl border border-zinc-800 bg-[#111418] flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {item.title || item.name}
                    </p>
                    <p className="text-xs text-zinc-500">
                      {item.category || item.slug || ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        togglePublish(cmsEntity, item.id, item.published)
                      }
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border ${
                        item.published
                          ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                          : "border-zinc-700 bg-zinc-900 text-zinc-400"
                      }`}
                    >
                      {item.published ? (
                        <Eye className="w-3.5 h-3.5" />
                      ) : (
                        <EyeOff className="w-3.5 h-3.5" />
                      )}
                      <span>{item.published ? "Published" : "Hidden"}</span>
                    </button>
                    <button
                      onClick={() => deleteContent(cmsEntity, item.id)}
                      className="p-2 rounded-lg border border-zinc-800 text-zinc-400 hover:text-rose-400 hover:border-rose-500/40"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
