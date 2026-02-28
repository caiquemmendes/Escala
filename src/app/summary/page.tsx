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

function SummaryContent() {
    const searchParams = useSearchParams();
    const shiftParam = searchParams?.get('shift');
    const yesterdayShiftIndex = shiftParam ? parseInt(shiftParam, 10) : 0;

    const [currentDate, setCurrentDate] = useState(new Date());

    const {
        monthYearString,
        daysInMonth,
        firstDayOfMonth,
        daysInPreviousMonth,
        previousMonthDays,
        nextMonthDays,
        today,
    } = useMemo(() => {
        const todayDate = new Date();
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        const monthNames = [
            "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
            "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
        ];

        const monthYearString = `${monthNames[month]} ${year}`;

        // Get number of days in the current month
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        // Get the day of the week the month starts on (0-6)
        const firstDayOfMonth = new Date(year, month, 1).getDay();

        // Get number of days in the previous month
        const daysInPreviousMonth = new Date(year, month, 0).getDate();

        // Calculate the numbers for the previous month's trailing days
        const prevDays = [];
        for (let i = firstDayOfMonth - 1; i >= 0; i--) {
            prevDays.push(daysInPreviousMonth - i);
        }

        // Calculate the numbers for the next month's leading days to fill the 7x6 grid (42 cells max)
        const totalCells = prevDays.length + daysInMonth;
        const remainingCells = Math.ceil(totalCells / 7) * 7 - totalCells;
        const nextDays = Array.from({ length: remainingCells }, (_, i) => i + 1);

        const isCurrentMonth = todayDate.getFullYear() === year && todayDate.getMonth() === month;

        return {
            monthYearString,
            daysInMonth,
            firstDayOfMonth,
            daysInPreviousMonth,
            previousMonthDays: prevDays,
            nextMonthDays: nextDays,
            today: isCurrentMonth ? todayDate.getDate() : 0,
        };
    }, [currentDate]);

    const goToPreviousMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const goToNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const goToToday = () => {
        setCurrentDate(new Date());
    };


    return (
        <div className="flex flex-col h-full grow w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {/* Header Section */}
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                <div className="flex items-center gap-4">
                    <div className="bg-primary text-white p-2 rounded-lg">
                        <span className="material-symbols-outlined text-2xl">calendar_view_month</span>
                    </div>
                    <div>
                        <h1 className="font-display font-bold text-3xl text-primary tracking-tight leading-none">{monthYearString}</h1>
                        <p className="text-text-muted font-mono text-sm mt-1">Visão Geral Mensal</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <Link href={`/forecast?shift=${yesterdayShiftIndex}`} className="group flex items-center justify-center h-10 px-4 rounded-xl bg-white border border-gray-200 hover:border-primary hover:bg-primary hover:text-white transition-all duration-200" title="Ver Previsão Contínua">
                        <span className="material-symbols-outlined">view_agenda</span>
                        <span className="ml-2 font-display font-bold hidden sm:block">Previsão</span>
                    </Link>
                    <Link href={`/print?shift=${yesterdayShiftIndex}`} className="group flex items-center justify-center h-10 px-4 rounded-xl bg-white border border-gray-200 hover:border-primary hover:bg-primary hover:text-white transition-all duration-200" title="Visualidade de Impressão">
                        <span className="material-symbols-outlined">print</span>
                    </Link>
                    <Link href="/" className="group flex items-center justify-center size-10 rounded-xl bg-white border border-gray-200 hover:border-primary hover:bg-primary hover:text-white transition-all duration-200" title="Voltar (Início)">
                        <span className="material-symbols-outlined">home</span>
                    </Link>
                    <div className="w-px h-6 bg-gray-200 mx-1"></div>
                    <button onClick={goToPreviousMonth} className="group flex items-center justify-center size-10 rounded-xl bg-white border border-gray-200 hover:border-primary hover:bg-primary hover:text-white transition-all duration-200">
                        <span className="material-symbols-outlined">chevron_left</span>
                    </button>
                    <button onClick={goToToday} className="h-10 px-6 rounded-xl bg-white border border-gray-200 font-display font-bold text-primary hover:border-primary hover:bg-primary hover:text-white transition-all duration-200">
                        Hoje
                    </button>
                    <button onClick={goToNextMonth} className="group flex items-center justify-center size-10 rounded-xl bg-white border border-gray-200 hover:border-primary hover:bg-primary hover:text-white transition-all duration-200">
                        <span className="material-symbols-outlined">chevron_right</span>
                    </button>
                </div>
            </header>

            {/* Calendar Grid Container */}
            <div className="flex flex-col bg-white rounded-[24px] shadow-sm border border-gray-200 overflow-hidden">
                {/* Weekday Headers */}
                <div className="grid grid-cols-7 border-b border-gray-100 bg-gray-50/50">
                    {["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"].map((day) => (
                        <div key={day} className="py-4 text-center font-mono text-sm font-medium text-text-muted">{day}</div>
                    ))}
                </div>

                {/* Days Grid */}
                <div className="grid grid-cols-7 auto-rows-fr bg-gray-100 gap-px border-b border-gray-100">
                    {/* Previous Month Days (Muted) */}
                    {previousMonthDays.map((day) => (
                        <div key={`prev-${day}`} className="bg-white/40 h-32 md:h-40 p-3 relative flex flex-col items-center justify-start group">
                            <span className="self-start font-mono text-sm text-gray-300">{day}</span>
                        </div>
                    ))}

                    {/* Current Month Days */}
                    {Array.from({ length: daysInMonth }).map((_, i) => {
                        const day = i + 1;
                        const isToday = day === today;

                        const targetDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day, 0, 0, 0);
                        const actualToday = new Date();
                        actualToday.setHours(0, 0, 0, 0);
                        const yesterday = new Date(actualToday);
                        yesterday.setDate(actualToday.getDate() - 1);

                        const diffTime = targetDate.getTime() - yesterday.getTime();
                        const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

                        const scheduleIndex = ((yesterdayShiftIndex + diffDays) % 4 + 4) % 4;
                        const shift = SHIFTS[scheduleIndex];

                        return (
                            <div
                                key={day}
                                className={`bg-white h-32 md:h-40 p-3 relative flex flex-col items-center justify-center group tooltip-trigger ${shift.hoverBg} transition-colors cursor-pointer ${isToday ? 'ring-2 ring-inset ring-primary z-10' : ''}`}
                            >
                                <span className="absolute top-3 left-3 font-display font-bold text-lg text-primary">{day}</span>
                                {isToday && (
                                    <div className="absolute top-3 right-3">
                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-primary text-white font-mono tracking-wide">HOJE</span>
                                    </div>
                                )}
                                <div className={`size-4 md:size-6 rounded-full ${shift.color} shadow-sm ring-4 ring-transparent ${shift.ring} transition-all`}></div>
                            </div>
                        );
                    })}

                    {/* Next Month Days (Muted) */}
                    {nextMonthDays.map((day) => (
                        <div key={`next-${day}`} className="bg-white/40 h-32 md:h-40 p-3 relative flex flex-col items-center justify-start group">
                            <span className="self-start font-mono text-sm text-gray-300">{day}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Sticky Footer Legend */}
            <div className="sticky bottom-0 w-full bg-white/95 backdrop-blur-sm border-t border-gray-200 py-4 px-6 mt-auto">
                <div className="max-w-[1200px] mx-auto flex flex-wrap justify-center gap-6 sm:gap-12">
                    <div className="flex items-center gap-3">
                        <div className="size-3 rounded-full bg-shift-night"></div>
                        <span className="font-display font-medium text-sm text-primary">Noite (18-00)</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="size-3 rounded-full bg-shift-morning"></div>
                        <span className="font-display font-medium text-sm text-primary">Manhã (06-12)</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="size-3 rounded-full bg-shift-afternoon"></div>
                        <span className="font-display font-medium text-sm text-primary">Tarde (12-18)</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="size-3 rounded-full bg-shift-off ring-1 ring-offset-1 ring-offset-white ring-gray-100"></div>
                        <span className="font-display font-bold text-sm text-shift-off">Folga</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function Summary() {
    return (
        <Suspense fallback={<div>Carregando...</div>}>
            <SummaryContent />
        </Suspense>
    );
}
