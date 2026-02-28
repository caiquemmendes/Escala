"use client";

import Link from "next/link";
import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";

const SHIFTS = [
    { name: 'Escala 1', time: '18:00 - 00:00', type: 'night', color: 'bg-shift-night', ring: 'group-hover:ring-purple-100', hoverBg: 'hover:bg-purple-50/30' },
    { name: 'Escala 2', time: '12:00 - 18:00', type: 'afternoon', color: 'bg-shift-afternoon', ring: 'group-hover:ring-orange-100', hoverBg: 'hover:bg-orange-50/30' },
    { name: 'Escala 3', time: '06:00 - 12:00', type: 'morning', color: 'bg-shift-morning', ring: 'group-hover:ring-blue-100', hoverBg: 'hover:bg-blue-50/30' },
    { name: 'Folga', time: 'Dia Livre', type: 'off', color: 'bg-shift-off', ring: 'group-hover:ring-green-100', hoverBg: 'hover:bg-green-50/30' },
];

function ForecastContent() {
    const searchParams = useSearchParams();
    const shiftParam = searchParams?.get('shift');
    const yesterdayShiftIndex = shiftParam ? parseInt(shiftParam, 10) : 0;

    const [currentDate, setCurrentDate] = useState(new Date());

    const daysInfo = useMemo(() => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Generate next 30 days
        const days = [];
        for (let i = 0; i < 30; i++) {
            const nextDate = new Date(today);
            nextDate.setDate(today.getDate() + i);

            const day = nextDate.getDate();
            const monthNames = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];
            const weekdayNames = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

            const monthString = monthNames[nextDate.getMonth()];
            const weekdayString = weekdayNames[nextDate.getDay()];

            // Logic to calculate exact shift based on yesterday's shift
            const targetDate = new Date(nextDate);
            targetDate.setHours(0, 0, 0, 0);

            const actualToday = new Date();
            actualToday.setHours(0, 0, 0, 0);
            const yesterday = new Date(actualToday);
            yesterday.setDate(actualToday.getDate() - 1);

            const diffTime = targetDate.getTime() - yesterday.getTime();
            const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

            const scheduleIndex = ((yesterdayShiftIndex + diffDays) % 4 + 4) % 4;
            const shift = SHIFTS[scheduleIndex];

            days.push({
                date: nextDate,
                dayString: day.toString().padStart(2, '0'),
                monthString,
                weekdayString,
                shift,
                isToday: i === 0
            });
        }
        return days;
    }, [yesterdayShiftIndex]);


    return (
        <div className="flex h-screen overflow-hidden bg-background-light text-text-main font-body selection:bg-shift-morning selection:text-white">
            {/* Left Sidebar (Fixed) */}
            <aside className="w-80 flex-shrink-0 bg-surface border-r border-[#E2E8F0] z-20 flex flex-col justify-between hidden md:flex h-full">
                <div className="p-8 flex flex-col gap-8">
                    {/* Header */}
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="material-symbols-outlined text-black text-2xl">grid_view</span>
                            <h1 className="font-display font-bold text-xl text-black tracking-tight">Cronograma Clean</h1>
                        </div>
                        <p className="text-sm text-text-muted">Planejamento de turnos</p>
                    </div>
                    {/* Today Summary Card */}
                    <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-6 shadow-sm relative overflow-hidden group">
                        <div className={`absolute top-0 left-0 w-1 h-full ${daysInfo[0]?.shift.color}`}></div>
                        <div className="flex justify-between items-start mb-4">
                            <span className="text-xs font-bold tracking-wider text-text-muted uppercase">Status Atual</span>
                            <span className={`${daysInfo[0]?.shift.color.replace('bg-', 'text-')} ${daysInfo[0]?.shift.color.replace('bg-', 'bg-')}/10 text-xs font-mono font-bold px-2 py-1 rounded-[4px]`}>HOJE</span>
                        </div>
                        <h2 className="font-display font-bold text-3xl text-black mb-1">{daysInfo[0]?.shift.name}</h2>
                        <p className="font-mono text-lg text-text-muted mb-4">{daysInfo[0]?.shift.time}</p>
                        <div className="flex items-center gap-2 text-sm text-[#2D3436]">
                            <span className="material-symbols-outlined text-base">schedule</span>
                            <span>Acompanhamento Prático</span>
                        </div>
                    </div>
                    {/* Legend */}
                    <div className="space-y-3">
                        <p className="text-xs font-bold text-text-muted uppercase tracking-wider">Legenda</p>
                        <div className="grid grid-cols-1 gap-2">
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full bg-shift-night"></div>
                                <span className="text-sm font-medium">Escala 1 (18h - 00h)</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full bg-shift-morning"></div>
                                <span className="text-sm font-medium">Escala 2 (06h - 12h)</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full bg-shift-afternoon"></div>
                                <span className="text-sm font-medium">Escala 3 (12h - 18h)</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full bg-shift-off"></div>
                                <span className="text-sm font-medium">Folga (Livre)</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Actions */}
                <div className="p-8 border-t border-[#E2E8F0] bg-[#FAFBFC]">
                    <div className="flex flex-col gap-3">
                        <Link href={`/print?shift=${yesterdayShiftIndex}`} className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-black text-white rounded-[12px] font-display font-bold hover:bg-gray-800 transition-colors">
                            <span className="material-symbols-outlined text-lg">print</span>
                            Exportar PDF
                        </Link>
                        <Link href="/" className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-white border border-[#E2E8F0] text-black rounded-[12px] font-display font-bold hover:bg-gray-50 transition-colors">
                            <span className="material-symbols-outlined text-lg">home</span>
                            Voltar (Início)
                        </Link>
                    </div>
                </div>
            </aside>

            {/* Main Content Area (Scrollable) */}
            <main className="flex-1 h-full overflow-y-auto relative bg-background-light">
                {/* Mobile Header (Visible only on mobile) */}
                <div className="md:hidden sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-[#E2E8F0] p-4 flex justify-between items-center">
                    <h1 className="font-display font-bold text-lg text-black">Sua Previsão</h1>
                    <div className="flex gap-2">
                        <Link href={`/print?shift=${yesterdayShiftIndex}`} className="p-2 rounded-lg bg-gray-100 text-black">
                            <span className="material-symbols-outlined">print</span>
                        </Link>
                        <Link href="/" className="p-2 rounded-lg bg-gray-100 text-black">
                            <span className="material-symbols-outlined">home</span>
                        </Link>
                    </div>
                </div>

                <div className="max-w-3xl mx-auto px-6 py-12 md:px-12">
                    <header className="mb-12 flex justify-between items-end">
                        <div>
                            <h2 className="text-4xl font-display font-bold text-black tracking-tight mb-2">Próximos 30 Dias</h2>
                            <p className="text-text-muted text-lg font-body">Ciclo calculado a partir de hoje.</p>
                        </div>
                    </header>

                    {/* Timeline Container */}
                    <div className="relative pl-4 overflow-hidden">
                        {/* Vertical Dashed Line - Using simple border instead of background image to ease setup */}
                        <div className="absolute left-[27px] top-4 bottom-0 w-0 border-r-2 border-dashed border-gray-300 z-0"></div>

                        {daysInfo.map((dayInfo, index) => {
                            // Show week separator every 7 days
                            const showWeekSeparator = index % 7 === 0;
                            const weekNumber = Math.floor(index / 7) + 1;
                            const { shift, isToday } = dayInfo;

                            return (
                                <div key={index}>
                                    {showWeekSeparator && (
                                        <div className="relative z-10 flex items-center gap-4 my-8 first:mt-0">
                                            <div className="w-8 h-8 rounded-full bg-white border border-[#E2E8F0] flex items-center justify-center shadow-sm">
                                                <span className="material-symbols-outlined text-sm text-text-muted">calendar_view_week</span>
                                            </div>
                                            <span className="text-xs font-bold text-text-muted uppercase tracking-wider bg-background-light px-2 pr-4 z-10">Semana {weekNumber}</span>
                                        </div>
                                    )}

                                    <div className={`group relative flex gap-6 items-stretch mb-4 hover:bg-gray-50 rounded-[12px] transition-colors cursor-pointer p-2 -ml-2`}>
                                        {/* Left Date Info */}
                                        <div className="w-24 flex-shrink-0 text-right pt-3 flex flex-col items-end">
                                            <span className="font-mono font-bold text-lg text-black">{dayInfo.dayString} {dayInfo.monthString}</span>
                                            <span className="font-body text-sm text-text-muted">{dayInfo.weekdayString}</span>
                                        </div>

                                        {/* Connector Dot */}
                                        {isToday ? (
                                            <div className={`absolute left-[31px] top-[26px] w-3 h-3 ${shift.color} rounded-full border-2 border-white z-10 shadow-sm ml-[-5px]`}></div>
                                        ) : (
                                            <div className={`absolute left-[31px] top-[26px] w-3 h-3 bg-white border-2 border-${shift.color.replace('bg-', '')} rounded-full z-10 ml-[-5px]`}></div>
                                        )}

                                        {/* Card */}
                                        <div className={`flex-1 ${isToday ? 'bg-[#FEF9E7]' : 'bg-white'} border border-[#E2E8F0] border-l-4 border-l-${shift.color.replace('bg-', '')} rounded-[12px] p-4 shadow-sm flex justify-between items-center group-hover:border-${shift.color.replace('bg-', '')}/30 transition-colors`}>
                                            <div>
                                                {shift.type === 'off' ? (
                                                    <>
                                                        <h3 className={`font-display font-bold text-lg text-${shift.color.replace('bg-', '')} mb-1 uppercase`}>{shift.name}</h3>
                                                        <p className="text-sm text-text-muted">Dia Livre</p>
                                                    </>
                                                ) : (
                                                    <>
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <h3 className="font-display font-bold text-lg text-black">{shift.name}</h3>
                                                            {isToday && <span className="bg-[#F0E68C] text-[#555] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">Hoje</span>}
                                                        </div>
                                                        <p className="text-sm text-gray-600">{shift.type === 'night' ? 'Noite' : shift.type === 'morning' ? 'Manhã' : 'Tarde'}</p>
                                                    </>
                                                )}

                                            </div>
                                            {shift.type === 'off' ? (
                                                <div className={`flex items-center gap-2 text-${shift.color.replace('bg-', '')}`}>
                                                    <span className="material-symbols-outlined text-xl">spa</span>
                                                </div>
                                            ) : (
                                                <div className="font-mono font-medium text-lg text-gray-600">{shift.time}</div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="h-20"></div>
                </div>
            </main>
        </div>
    );
}

export default function Forecast() {
    return (
        <Suspense fallback={<div>Carregando...</div>}>
            <ForecastContent />
        </Suspense>
    );
}
