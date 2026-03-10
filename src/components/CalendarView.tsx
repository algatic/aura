import React, { useState } from 'react';
import {
    format,
    addMonths,
    subMonths,
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    isSameMonth,
    isSameDay,
    addDays,
    isToday
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useJournal } from '../context/JournalContext';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

import { enUS } from 'date-fns/locale/en-US';
import { zhCN } from 'date-fns/locale/zh-CN';
import { de as deLocale } from 'date-fns/locale/de';
import { ja as jaLocale } from 'date-fns/locale/ja';

export default function CalendarView({ onSelectDate }: { onSelectDate: (date: string) => void }) {
    const [currentDate, setCurrentDate] = useState(new Date());
    const { logs, profile, t } = useJournal();

    const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
    const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
    const goToToday = () => setCurrentDate(new Date());

    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart, { weekStartsOn: 1 }); // Monday start
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

    const weekDays = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

    const getLocale = () => {
        switch (profile.language) {
            case 'en': return enUS;
            case 'zh': return zhCN;
            case 'de': return deLocale;
            case 'ja': return jaLocale;
            default: return zhCN;
        }
    };

    const getMoodColor = (mood?: string | null) => {
        switch (mood) {
            case 'excellent': return 'var(--mood-excellent)';
            case 'good': return 'var(--mood-good)';
            case 'neutral': return 'var(--mood-neutral)';
            case 'bad': return 'var(--mood-bad)';
            case 'terrible': return 'var(--mood-terrible)';
            default: return 'transparent';
        }
    };

    const getMoodEmoji = (mood?: string | null) => {
        switch (mood) {
            case 'excellent': return '🤩';
            case 'good': return '🙂';
            case 'neutral': return '😐';
            case 'bad': return '😞';
            case 'terrible': return '😭';
            default: return '';
        }
    };

    const rows = [];
    let day = startDate;

    while (day <= endDate) {
        const week = [];
        for (let i = 0; i < 7; i++) {
            const cloneDay = day;
            const dateKey = format(cloneDay, 'yyyy-MM-dd');
            const log = logs[dateKey];
            const isCurrentMonth = isSameMonth(cloneDay, monthStart);
            const isDayToday = isToday(cloneDay);

            week.push(
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    key={dateKey}
                    onClick={() => onSelectDate(dateKey)}
                    className={clsx(
                        "calendar-cell glass-card",
                        !isCurrentMonth && "text-muted opacity-50",
                        isDayToday && "today-cell"
                    )}
                    style={{
                        padding: '0.5rem',
                        minHeight: '80px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                        border: isDayToday ? '2px solid var(--primary)' : undefined,
                        background: log?.mood ? `linear-gradient(to bottom right, var(--surface), ${getMoodColor(log.mood)}22)` : undefined
                    }}
                >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <span style={{
                            fontWeight: isDayToday ? 700 : 500,
                            color: isDayToday ? 'var(--primary)' : 'inherit'
                        }}>
                            {format(cloneDay, 'd')}
                        </span>
                        {log?.mood && (
                            <span style={{ fontSize: '1.2rem' }} title={log.mood}>
                                {getMoodEmoji(log.mood)}
                            </span>
                        )}
                    </div>

                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginTop: 'auto' }}>
                        {log?.praise && <div className="indicator indicator-praise" title="Praise"></div>}
                        {log?.improve && <div className="indicator indicator-improve" title="Improve"></div>}
                        {log?.summary && <div className="indicator indicator-summary" title="Summary"></div>}
                        {log?.learned && <div className="indicator indicator-learned" title="Learned"></div>}
                    </div>
                </motion.div>
            );
            day = addDays(day, 1);
        }
        rows.push(
            <div key={day.toString()} style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.5rem', marginBottom: '0.5rem' }}>
                {week}
            </div>
        );
    }

    return (
        <div className="calendar-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '1.5rem', margin: 0 }}>
                    {format(currentDate, profile.language === 'zh' || profile.language === 'ja' ? 'yyyy年 MM月' : 'MMMM yyyy', { locale: getLocale() })}
                </h2>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn-secondary" onClick={goToToday} style={{ padding: '0.5rem 1rem', background: 'var(--surface)', border: '1px solid var(--surface-border)', borderRadius: 'var(--radius-md)' }}>
                        {t('calendar.today')}
                    </button>
                    <button className="btn-icon glass-card" onClick={prevMonth} style={{ padding: '0.5rem' }}>
                        <ChevronLeft size={20} />
                    </button>
                    <button className="btn-icon glass-card" onClick={nextMonth} style={{ padding: '0.5rem' }}>
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.5rem', marginBottom: '0.5rem' }}>
                {weekDays.map(day => (
                    <div key={day} style={{ textAlign: 'center', fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                        {t(`calendar.${day}`)}
                    </div>
                ))}
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentDate.toString()}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                >
                    {rows}
                </motion.div>
            </AnimatePresence>

            <style>{`
        .indicator {
          width: 6px;
          height: 6px;
          border-radius: 50%;
        }
        .indicator-praise { background-color: var(--mood-excellent); }
        .indicator-improve { background-color: var(--mood-bad); }
        .indicator-summary { background-color: var(--primary); }
        .indicator-learned { background-color: var(--mood-good); }
      `}</style>
        </div>
    );
}
