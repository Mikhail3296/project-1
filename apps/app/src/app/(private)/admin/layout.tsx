"use client"

import { ReactNode } from "react"
import AdminAuthGuard from "@/packages/components/blocks-app/app-admin/AdminAuthGuard"
import { AdminStateProvider } from "@/packages/components/blocks-app/app-admin/AdminStateProvider"
import { AdminSocketProvider } from "@/packages/components/blocks-app/app-admin/AdminSocketProvider"
import { AdminNoticesProvider } from "@/packages/components/blocks-app/app-admin/AdminNoticesProvider"
import { NotificationsProvider } from "@/packages/components/blocks-app/app-admin/NotificationsContext"
import { NotificationsDrawer } from "@/packages/components/blocks-app/app-admin/NotificationsDrawer"
import { AskForNotificationPush } from "@/packages/components/blocks-app/AskForNotificationPush"

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <AdminStateProvider>
        <AdminSocketProvider>
          <AdminNoticesProvider>
            <NotificationsProvider>
              <AdminAuthGuard>
                <AskForNotificationPush />
                <main>{children}</main>
                <NotificationsDrawer />
              </AdminAuthGuard>
            </NotificationsProvider>
          </AdminNoticesProvider>
        </AdminSocketProvider>
      </AdminStateProvider>
    </div>
  )
}
