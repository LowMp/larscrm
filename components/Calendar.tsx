'use client';

import { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import { ko } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Calendar() {
    const [currentDate, setCurrentDate] = useState(new Date());

    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

    // Add padding days for start of month grid
    const startDay = monthStart.getDay(); // 0 is Sunday
    const paddingDays = Array(startDay).fill(null);

    const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
    const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));

    return (
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl border border-white/40 shadow-xl shadow-slate-200/50 p-8 h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-3xl font-bold text-slate-800 tracking-tight">
                        {format(currentDate, 'yyyy년 M월', { locale: ko })}
                    </h2>
                    <p className="text-slate-500 font-medium mt-1">일정을 확인하고 관리하세요</p>
                </div>
                <div className="flex items-center gap-2 bg-slate-100/80 p-1.5 rounded-2xl">
                    <button onClick={prevMonth} className="p-2 hover:bg-white rounded-xl shadow-sm transition-all text-slate-600 hover:text-slate-900">
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button onClick={nextMonth} className="p-2 hover:bg-white rounded-xl shadow-sm transition-all text-slate-600 hover:text-slate-900">
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-7 gap-4 mb-4">
                {['일', '월', '화', '수', '목', '금', '토'].map((day, i) => (
                    <div key={day} className={cn(
                        "text-center font-semibold text-sm py-2 uppercase tracking-wider",
                        i === 0 ? "text-red-400" : "text-slate-400"
                    )}>
                        {day}
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-7 gap-4 flex-1 auto-rows-fr">
                {paddingDays.map((_, i) => (
                    <div key={`padding-${i}`} className="bg-transparent" />
                ))}
                {days.map((day, i) => {
                    const isToday = isSameDay(day, new Date());
                    return (
                        <div
                            key={day.toString()}
                            className={cn(
                                "relative group bg-white/50 hover:bg-white border border-transparent hover:border-primary/20 hover:shadow-lg hover:shadow-blue-500/10 rounded-2xl p-3 transition-all duration-300 flex flex-col gap-1 min-h-[100px]",
                                isToday && "ring-2 ring-primary ring-offset-2 ring-offset-blue-50 bg-white"
                            )}
                        >
                            <span className={cn(
                                "text-lg font-semibold w-8 h-8 flex items-center justify-center rounded-full transition-colors",
                                isToday ? "bg-primary text-white" : "text-slate-700 group-hover:text-primary",
                                day.getDay() === 0 && !isToday && "text-red-500"
                            )}>
                                {format(day, 'd')}
                            </span>

                            {/* Mock Events - showing only on some days */}
                            {i % 5 === 0 && (
                                <div className="mt-auto">
                                    <div className="text-[10px] font-medium px-2 py-1 rounded-lg bg-blue-50 text-blue-600 truncate border border-blue-100">
                                        📞 신규 상담
                                    </div>
                                </div>
                            )}
                            {i % 7 === 2 && (
                                <div className="mt-1">
                                    <div className="text-[10px] font-medium px-2 py-1 rounded-lg bg-emerald-50 text-emerald-600 truncate border border-emerald-100">
                                        💰 결제 예정
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
