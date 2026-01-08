'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Users, CreditCard, ShoppingCart, Wrench, Package, Box, LayoutDashboard } from 'lucide-react';

const menuItems = [
    { name: '대시보드', icon: LayoutDashboard, href: '/dashboard', emoji: '🏠' },
    { name: '고객관리', icon: Users, href: '/dashboard/customers', emoji: '👥' },
    { name: '회계관리', icon: CreditCard, href: '/dashboard/accounting', emoji: '💰' },
    { name: '주문관리', icon: ShoppingCart, href: '/dashboard/orders', emoji: '📦' },
    { name: 'A/S 관리', icon: Wrench, href: '/dashboard/service', emoji: '🔧' },
    { name: '재고관리', icon: Package, href: '/dashboard/inventory', emoji: '📊' },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 flex-shrink-0 border-r border-border/40 bg-white/70 backdrop-blur-xl h-screen sticky top-0 flex flex-col pt-8 pb-4">
            <div className="px-6 mb-8">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                    Lars CRM
                </h1>
            </div>

            <nav className="flex-1 px-4 space-y-2">
                {menuItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                                isActive
                                    ? "bg-primary/10 text-primary shadow-sm ring-1 ring-primary/20"
                                    : "text-muted-foreground hover:bg-white/50 hover:text-foreground hover:shadow-sm"
                            )}
                        >
                            <span className="text-lg filter drop-shadow-sm group-hover:scale-110 transition-transform">{item.emoji}</span>
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="px-6 mt-auto">
                <div className="p-4 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 border border-border/50 shadow-inner">
                    <p className="text-xs text-muted-foreground font-medium mb-1">Signed in as</p>
                    <p className="text-sm font-semibold text-foreground">Admin User</p>
                    <p className="text-xs text-muted-foreground">Seoul Branch</p>
                </div>
            </div>
        </aside>
    );
}
