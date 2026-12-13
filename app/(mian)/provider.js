"use client";
import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from './_components/AppSidebar.jsx';
import WelcomeContainer from './dashboard/_components/welcomeContainer';
import { useUser } from '@/app/provider'

function DashboardProvider({ children }) {
  const { user, loading } = useUser()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) router.replace('/auth')
  }, [loading, router, user])

  if (loading || !user) {
    return <div className="flex min-h-screen items-center justify-center" role="status">Loading your workspace...</div>
  }

  return (
    <SidebarProvider>
        <AppSidebar />
        <div className="w-full min-w-0">
          <SidebarTrigger />
          <WelcomeContainer />
          {children}
        </div>
    </SidebarProvider>
  )
}

export default DashboardProvider
