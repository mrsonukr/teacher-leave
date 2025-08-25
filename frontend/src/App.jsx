import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs'
import { LeaveRequestForm } from './components/LeaveRequestForm'
import { StatusChecker } from './components/StatusChecker'
import { AdminPanel } from './components/AdminPanel'
import { Toaster } from './components/ui/toaster'
import { FileText, Search, Shield, GraduationCap } from 'lucide-react'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="p-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full shadow-lg">
              <GraduationCap className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            Teacher Leave Management System
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A modern, efficient system for managing teacher leave requests with real-time status tracking
          </p>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="submit" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-2xl mx-auto mb-8 h-14">
            <TabsTrigger value="submit" className="flex items-center gap-2 text-base">
              <FileText className="h-5 w-5" />
              Submit Request
            </TabsTrigger>
            <TabsTrigger value="status" className="flex items-center gap-2 text-base">
              <Search className="h-5 w-5" />
              Check Status
            </TabsTrigger>
            <TabsTrigger value="admin" className="flex items-center gap-2 text-base">
              <Shield className="h-5 w-5" />
              Admin Panel
            </TabsTrigger>
          </TabsList>

          <TabsContent value="submit" className="mt-8">
            <LeaveRequestForm />
          </TabsContent>

          <TabsContent value="status" className="mt-8">
            <StatusChecker />
          </TabsContent>

          <TabsContent value="admin" className="mt-8">
            <AdminPanel />
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-500">
          <div className="border-t pt-8">
            <p className="text-sm">
              © 2025 Teacher Leave Management System. Built with React, Vite, and Shadcn UI.
            </p>
          </div>
        </footer>
      </div>
      
      <Toaster />
    </div>
  )
}

export default App