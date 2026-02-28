"use client";

import { useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const SHIFTS = [
    { name: 'Escala 1', time: '18:00 - 00:00', type: 'night', color: 'bg-shift-night', icon: 'bedtime' },
    { name: 'Escala 2', time: '12:00 - 18:00', type: 'afternoon', color: 'bg-shift-afternoon', icon: 'sunny' },
    { name: 'Escala 3', time: '06:00 - 12:00', type: 'morning', color: 'bg-shift-morning', icon: 'wb_twilight' },
    { name: 'FOLGA', time: 'LIVRE', type: 'off', color: 'bg-shift-off', icon: 'weekend' },
];

function PrintContent() {
    const searchParams = useSearchParams();
    const shiftParam = searchParams?.get('shift');
    const yesterdayShiftIndex = shiftParam ? parseInt(shiftParam, 10) : 0;

    const scheduleData = useMemo(() => {
        const today = new Date();
        // Simulate data generated on current day
        const generatorDate = today.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' });
        const monthYear = today.toLocaleDateString('pt-BR', { month: 'long' }).toUpperCase();
        const currentYear = today.getFullYear();

        // Simulate schedule logic for current month
        const days = [];
        let workDays = 0;
        let offDays = 0;

        // For simplicity of print preview, just loop 30 days
        for (let i = 1; i <= 30; i++) {
            const date = new Date(currentYear, today.getMonth(), i);

            const targetDate = new Date(date);
            targetDate.setHours(0, 0, 0, 0);

            const actualToday = new Date();
            actualToday.setHours(0, 0, 0, 0);
            const yesterday = new Date(actualToday);
            yesterday.setDate(actualToday.getDate() - 1);

            const diffTime = targetDate.getTime() - yesterday.getTime();
            const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

            const scheduleIndex = ((yesterdayShiftIndex + diffDays) % 4 + 4) % 4;
            const shift = SHIFTS[scheduleIndex];

            if (shift.type === 'off') {
                offDays++;
            } else {
                workDays++;
            }

            days.push({
                dateString: `${i.toString().padStart(2, '0')} ${date.toLocaleDateString('pt-BR', { month: 'short' })}`,
                weekDay: date.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', ''),
                type: shift.type,
                name: shift.name,
                time: shift.time,
                icon: shift.icon
            });
        }

        return { generatorDate, monthYear, currentYear, days, workDays, offDays, yesterdayShiftIndex };
    }, [yesterdayShiftIndex]);

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-body text-black antialiased">
            {/* Top Navigation / Controls (Hidden on Print) */}
            <div className="no-print sticky top-0 z-50 w-full bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
                <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center size-10 rounded-xl bg-primary/10 text-primary">
                            <span className="material-symbols-outlined">calendar_month</span>
                        </div>
                        <div>
                            <h1 className="font-display font-bold text-lg text-slate-900 dark:text-white leading-tight">Visualização de Impressão</h1>
                            <p className="text-xs text-slate-500 font-medium">A4 Retrato • Escala de Cinza</p>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <Link href={`/forecast?shift=${scheduleData.yesterdayShiftIndex}`} className="hidden sm:flex items-center justify-center h-10 px-6 rounded-xl bg-gray-100 text-slate-900 text-sm font-bold hover:bg-gray-200 transition-colors">
                            Voltar
                        </Link>
                        <button className="flex items-center gap-2 h-10 px-6 rounded-xl bg-primary text-white text-sm font-bold hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95" onClick={() => window.print()}>
                            <span className="material-symbols-outlined text-[18px]">print</span>
                            <span>Imprimir</span>
                        </button>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        @media print {
            @page {
                size: A4 portrait;
                margin: 0;
            }
            body {
                background-color: white !important;
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
            }
            .no-print {
                display: none !important;
            }
            .print-container {
                box-shadow: none !important;
                margin: 0 !important;
                width: 100% !important;
                max-width: none !important;
                border: none !important;
                padding: 1cm !important;
            }
            tr.bg-gray-50 {
                background-color: #f9fafb !important;
            }
        }
        .paper-shadow {
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0,0,0,0.05);
        }
      `}} />

            {/* Main Content Area */}
            <main className="flex-grow flex justify-center p-4 sm:p-8 md:p-12 overflow-y-auto">
                <div className="print-container paper-shadow bg-white w-full max-w-[210mm] min-h-[297mm] p-[10mm] sm:p-[15mm] md:p-[20mm] mx-auto relative flex flex-col">
                    {/* Print Header */}
                    <header className="flex flex-col gap-6 border-b-2 border-black pb-6 mb-8">
                        <div className="flex justify-between items-start">
                            <div className="flex flex-col">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="material-symbols-outlined text-3xl text-black">grid_view</span>
                                    <h2 className="font-display font-bold text-2xl tracking-tight text-black uppercase">Cronograma Clean</h2>
                                </div>
                                <p className="text-sm text-gray-600 font-mono">Gerado em {scheduleData.generatorDate}</p>
                            </div>
                            <div className="text-right">
                                <h1 className="font-display font-bold text-4xl text-black leading-none">{scheduleData.monthYear}</h1>
                                <p className="font-display text-xl text-gray-500 font-medium">{scheduleData.currentYear}</p>
                            </div>
                        </div>

                        <div className="flex gap-8 pt-2">
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-lg">work</span>
                                <span className="text-sm font-bold">{scheduleData.workDays} Dias de Trabalho</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-lg">home</span>
                                <span className="text-sm font-bold">{scheduleData.offDays} Dias de Folga</span>
                            </div>
                        </div>
                    </header>

                    {/* Schedule Table */}
                    <div className="flex-grow">
                        <table className="w-full border-collapse text-left text-sm">
                            <thead>
                                <tr className="border-b-2 border-black">
                                    <th className="py-2 px-3 font-display font-bold uppercase text-xs tracking-wider w-24">Data</th>
                                    <th className="py-2 px-3 font-display font-bold uppercase text-xs tracking-wider w-24">Dia</th>
                                    <th className="py-2 px-3 font-display font-bold uppercase text-xs tracking-wider">Escala</th>
                                    <th className="py-2 px-3 font-display font-bold uppercase text-xs tracking-wider text-right w-32">Horário</th>
                                </tr>
                            </thead>
                            <tbody className="font-mono text-xs sm:text-sm leading-relaxed">
                                {scheduleData.days.map((day, idx) => (
                                    <tr key={idx} className={`border-b ${day.type === 'off' ? 'border-b-2 border-black/80 bg-gray-100' : 'border-gray-300'} ${idx % 2 === 1 && day.type !== 'off' ? 'bg-gray-50' : ''}`}>
                                        <td className="py-3 px-3 font-bold text-black capitalize">{day.dateString}</td>
                                        <td className={`py-3 px-3 ${day.type === 'off' ? 'text-black font-bold' : 'text-gray-600'} capitalize`}>{day.weekDay}</td>
                                        <td className="py-3 px-3 font-bold text-black flex items-center gap-2">
                                            <span className={`material-symbols-outlined text-[18px] ${day.type === 'off' ? 'text-black' : ''}`}>{day.icon}</span> {day.name}
                                        </td>
                                        <td className={`py-3 px-3 text-right ${day.type === 'off' ? 'font-bold' : ''}`}>{day.time}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <footer className="mt-8 pt-4 border-t border-gray-300 flex justify-between items-center text-xs text-gray-500 font-mono">
                        <div>
                            <span className="block">Cronograma Clean © {scheduleData.currentYear}</span>
                            <span className="block text-[10px] mt-1">Planejamento simplificado para turnos rotativos.</span>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-1">
                                <span className="material-symbols-outlined text-sm">print</span>
                                <span>Impresso via Web</span>
                            </div>
                        </div>
                    </footer>
                </div>
            </main>
        </div>
    );
}

export default function PrintView() {
    return (
        <Suspense fallback={<div>Carregando...</div>}>
            <PrintContent />
        </Suspense>
    );
}
