import type { Metadata } from 'next';
import { Sidebar } from '@/components/Sidebar';

export const metadata: Metadata = {
    title: 'Lars CRM Dashboard',
    description: 'Manage your business efficiently',
};

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-[url('/bg-abstract.jpg')] bg-cover bg-center bg-fixed">
            {/* 
         Note: I added a background image reference. 
         For now it will fallback to the background color if image is missing.
         I'll use a nice gradient fallback in globals.css or here.
      */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50 -z-10" />

            <Sidebar />
            <main className="flex-1 p-8 overflow-y-auto h-screen">
                {children}
            </main>
        </div>
    );
}
