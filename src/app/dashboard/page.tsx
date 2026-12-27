"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LogOut,
  PlusCircle,
  Clock,
  Bell,
  FolderKanban,
  Loader2,
  User,
} from "lucide-react";

interface ProjectUpdate {
  id: string;
  status: string;
  note: string;
  createdBy: string;
  createdAt: string;
}

interface Project {
  id: string;
  title: string;
  status: string;
  progressPercent: number;
  assignedStaff: string;
  startDate: string | null;
  expectedFinishDate: string | null;
  summary: string;
  updates: ProjectUpdate[];
}

interface Enquiry {
  id: string;
  brandName: string;
  serviceSlug: string;
  categorySlug: string;
  description: string;
  status: string;
  createdAt: string;
}

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  createdAt: string;
}

interface UserProfile {
  id: string;
  fullName: string;
  username: string;
  email: string;
  mobile: string;
  role: string;
}

export default function ClientDashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  useEffect(() => {
    fetch("/api/client/dashboard")
      .then((res) => {
        if (res.status === 401) {
          router.push("/login");
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data) {
          setUser(data.user);
          setEnquiries(data.enquiries || []);
          setProjects(data.projects || []);
          setNotifications(data.notifications || []);
        }
      })
      .finally(() => setLoading(false));
  }, [router]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#090B0D]">
        <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="bg-[#090B0D] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
              Client Portal
            </span>
            <h1 className="text-3xl font-bold text-white mt-1">
              Welcome, {user.fullName}
            </h1>
            <p className="text-xs text-zinc-400 mt-1">
              @{user.username} &bull; {user.email} &bull; {user.mobile}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-xs"
            >
              <PlusCircle className="w-4 h-4" />
              <span>New Project Enquiry</span>
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-800 hover:border-zinc-700 text-zinc-300 text-xs"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Projects */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <FolderKanban className="w-5 h-5 text-emerald-400" />
            <h2 className="text-xl font-bold text-white">Active &amp; Tracked Projects</h2>
          </div>

          {projects.length === 0 ? (
            <div className="p-8 rounded-2xl border border-zinc-800 bg-[#111418] text-center text-sm text-zinc-400">
              No active projects yet. Submit an enquiry to begin your food product journey!
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="p-6 rounded-2xl border border-zinc-800 bg-[#111418] space-y-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold text-white">{p.title}</h3>
                      <p className="text-xs text-zinc-400 mt-1">
                        Lead: {p.assignedStaff}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold shrink-0">
                      {p.status}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-zinc-400">
                      <span>Development Progress</span>
                      <span className="text-emerald-400 font-semibold">
                        {p.progressPercent}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-zinc-800 overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full"
                        style={{ width: `${p.progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {p.updates.length > 0 && (
                    <div className="space-y-2.5 pt-2 border-t border-zinc-800">
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                        Milestone Updates
                      </p>
                      {p.updates.map((u) => (
                        <div
                          key={u.id}
                          className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800/80 text-xs space-y-1"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-emerald-400">
                              {u.status}
                            </span>
                            <span className="text-zinc-500">
                              {new Date(u.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-zinc-300">{u.note}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Enquiries + Notifications */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-emerald-400" />
              <h2 className="text-xl font-bold text-white">Submitted Enquiries</h2>
            </div>

            {enquiries.length === 0 ? (
              <div className="p-6 rounded-2xl border border-zinc-800 bg-[#111418] text-sm text-zinc-400">
                You have not submitted any enquiries while signed in yet.
              </div>
            ) : (
              <div className="space-y-3">
                {enquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="p-5 rounded-2xl border border-zinc-800 bg-[#111418] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-sm text-white">
                          {enq.brandName || "Food Product Enquiry"}
                        </h3>
                        <span className="text-[11px] px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">
                          {enq.status}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 line-clamp-2">
                        {enq.description}
                      </p>
                    </div>
                    <span className="text-xs text-zinc-500 shrink-0">
                      {new Date(enq.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-amber-400" />
              <h2 className="text-xl font-bold text-white">Notifications</h2>
            </div>
            <div className="space-y-3">
              {notifications.length === 0 ? (
                <div className="p-5 rounded-2xl border border-zinc-800 bg-[#111418] text-xs text-zinc-400">
                  No new notifications.
                </div>
              ) : (
                notifications.map((n) => (
                  <div
                    key={n.id}
                    className="p-4 rounded-2xl border border-zinc-800 bg-[#111418] space-y-1"
                  >
                    <p className="text-xs font-bold text-white">{n.title}</p>
                    <p className="text-xs text-zinc-400">{n.message}</p>
                  </div>
                ))
              )}
            </div>

            <div className="p-5 rounded-2xl border border-zinc-800 bg-[#111418] space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                <User className="w-4 h-4" />
                <span>Account Profile</span>
              </div>
              <p className="text-xs text-zinc-300">{user.fullName}</p>
              <p className="text-xs text-zinc-400">{user.email}</p>
              <p className="text-xs text-zinc-400">{user.mobile}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
