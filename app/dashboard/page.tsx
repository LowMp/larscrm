import { Calendar } from '@/components/Calendar';
import { Bell, Search } from 'lucide-react';

export default function DashboardPage() {
    return (
        <div className="h-full flex flex-col gap-6">
            {/* Header Area */}
            <header className="flex items-center justify-between mb-2">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">대시보드</h1>
                    <p className="text-slate-500">환영합니다, 관리자님.오늘의 일정을 확인하세요.</p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="검색..."
                            className="pl-10 pr-4 py-2 rounded-full bg-white/50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all w-64"
                        />
                    </div>
                    <button className="p-2 rounded-full bg-white/50 hover:bg-white text-slate-600 hover:text-primary transition-all relative">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                    </button>
                </div>
            </header>

            {/* Main Content Grid */}
            <div className="grid grid-cols-12 gap-6 flex-1 min-h-0">
                {/* Left Stats Column (Small) - As requested "Left appropriate spacing/menu" 
            Sidebar is 256px. This area is "Main Content".
            User said "Calendar right, largest". 
            I will put the Calendar in col-span-8 or 9, and some quick widgets on the left 3 or 4.
        */}
                <div className="col-span-12 lg:col-span-8 xl:col-span-9 h-full min-h-[500px]">
                    <Calendar />
                </div>

                <div className="col-span-12 lg:col-span-4 xl:col-span-3 flex flex-col gap-6">
                    {/* Quick Stats Widget */}
                    <div className="bg-white/60 backdrop-blur-lg rounded-3xl p-6 border border-white/40 shadow-lg shadow-slate-200/50">
                        <h3 className="font-semibold text-slate-700 mb-4 flex items-center gap-2">
                            <span>⚡</span> 빠른 현황
                        </h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center p-3 rounded-xl bg-white/50">
                                <span className="text-sm text-slate-500">신규 문의</span>
                                <span className="font-bold text-blue-600">12건</span>
                            </div>
                            <div className="flex justify-between items-center p-3 rounded-xl bg-white/50">
                                <span className="text-sm text-slate-500">결제 대기</span>
                                <span className="font-bold text-emerald-600">3건</span>
                            </div>
                            <div className="flex justify-between items-center p-3 rounded-xl bg-white/50">
                                <span className="text-sm text-slate-500">A/S 요청</span>
                                <span className="font-bold text-orange-600">5건</span>
                            </div>
                        </div>
                    </div>

                    {/* Recent Activity Widget */}
                    <div className="bg-white/60 backdrop-blur-lg rounded-3xl p-6 border border-white/40 shadow-lg shadow-slate-200/50 flex-1">
                        <h3 className="font-semibold text-slate-700 mb-4">최근 활동</h3>
                        <div className="space-y-4 relative">
                            {/* Activity Items with connected line */}
                            <div className="absolute left-2 top-2 bottom-2 w-0.5 bg-slate-200"></div>

                            {[1, 2, 3].map((_, i) => (
                                <div key={i} className="flex gap-4 relative">
                                    <div className="w-4 h-4 rounded-full bg-blue-100 border-2 border-blue-500 shrink-0 z-10" />
                                    <div>
                                        <p className="text-sm font-medium text-slate-800">김철수 고객님 상담</p>
                                        <p className="text-xs text-slate-500">10분 전 • 전화 상담</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
