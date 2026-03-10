import React, { useState, useMemo } from 'react';
import { useJournal } from '../context/JournalContext';
import { format, subMonths, addMonths, startOfMonth, endOfMonth, isWithinInterval, parseISO } from 'date-fns';
import { ChevronLeft, ChevronRight, TrendingUp, Sparkles, Target, BookOpen } from 'lucide-react';

export default function ReportView() {
    const { logs, profile, t } = useJournal();
    const [currentMonth, setCurrentMonth] = useState(new Date());

    const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
    const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

    const reportData = useMemo(() => {
        const start = startOfMonth(currentMonth);
        const end = endOfMonth(currentMonth);

        const monthLogs = Object.values(logs).filter(log => {
            const date = parseISO(log.date);
            return isWithinInterval(date, { start, end });
        });

        const moodCounts = { excellent: 0, good: 0, neutral: 0, bad: 0, terrible: 0 };
        const highlights = { praise: [] as string[], improve: [] as string[], learned: [] as string[] };

        monthLogs.forEach(log => {
            if (log.mood) moodCounts[log.mood]++;
            if (log.praise) highlights.praise.push(log.praise);
            if (log.improve) highlights.improve.push(log.improve);
            if (log.learned) highlights.learned.push(log.learned);
        });

        const totalDays = monthLogs.length;

        return { moodCounts, highlights, totalDays };
    }, [logs, currentMonth]);

    const { moodCounts, highlights, totalDays } = reportData;

    const getMoodPercentage = (count: number) => totalDays === 0 ? 0 : Math.round((count / totalDays) * 100);

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.5rem', margin: 0 }}>{t('report.title')}</h2>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <button className="btn-icon glass-card" onClick={prevMonth}><ChevronLeft size={20} /></button>
                    <span style={{ fontWeight: 600, minWidth: '120px', textAlign: 'center' }}>
                        {format(currentMonth, profile.language === 'zh' || profile.language === 'ja' ? 'yyyy年 MM月' : 'MMMM yyyy')}
                    </span>
                    <button className="btn-icon glass-card" onClick={nextMonth}><ChevronRight size={20} /></button>
                </div>
            </div>

            {totalDays === 0 ? (
                <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                    <p>{t('report.noEntries')}</p>
                    <p>{t('report.startJournaling')}</p>
                </div>
            ) : (
                <>
                    {/* Mood Chart */}
                    <div className="glass-card" style={{ padding: '1.5rem' }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: 0, marginBottom: '1.5rem' }}>
                            <TrendingUp size={20} /> {t('report.moodOverview')}
                        </h3>
                        <div style={{ display: 'flex', gap: '1rem', height: '150px', alignItems: 'flex-end', justifyContent: 'space-around', paddingBottom: '2rem', position: 'relative', borderBottom: '1px solid var(--surface-border)' }}>
                            {[
                                { label: '🤩', key: 'excellent', color: 'var(--mood-excellent)' },
                                { label: '🙂', key: 'good', color: 'var(--mood-good)' },
                                { label: '😐', key: 'neutral', color: 'var(--mood-neutral)' },
                                { label: '😞', key: 'bad', color: 'var(--mood-bad)' },
                                { label: '😭', key: 'terrible', color: 'var(--mood-terrible)' },
                            ].map(mood => {
                                const count = moodCounts[mood.key as keyof typeof moodCounts];
                                const height = getMoodPercentage(count) + '%';
                                return (
                                    <div key={mood.key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '40px', height: '100%', justifyContent: 'flex-end' }}>
                                        <div style={{ fontSize: '0.8rem', marginBottom: '0.5rem', fontWeight: 600 }}>{count}</div>
                                        <div style={{
                                            width: '100%',
                                            height: count === 0 ? '4px' : height,
                                            backgroundColor: mood.color,
                                            borderRadius: 'var(--radius-md) var(--radius-md) 0 0',
                                            transition: 'height 0.5s ease',
                                            opacity: 0.8
                                        }}></div>
                                        <div style={{ position: 'absolute', bottom: '-28px', fontSize: '1.25rem' }}>{mood.label}</div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {/* Highlights Lists */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>

                        <div className="glass-card" style={{ padding: '1.5rem' }}>
                            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: 0, marginBottom: '1rem', color: 'var(--mood-excellent)' }}>
                                <Sparkles size={20} /> {t('report.praiseList')}
                            </h3>
                            {highlights.praise.length === 0 ? <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{t('report.noPraise')}</div> : (
                                <ul style={{ paddingLeft: '1.25rem', margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem' }}>
                                    {highlights.praise.slice(0, 10).map((p, i) => <li key={i}>{p}</li>)}
                                </ul>
                            )}
                        </div>

                        <div className="glass-card" style={{ padding: '1.5rem' }}>
                            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: 0, marginBottom: '1rem', color: 'var(--mood-bad)' }}>
                                <Target size={20} /> {t('report.improveList')}
                            </h3>
                            {highlights.improve.length === 0 ? <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{t('report.noImprove')}</div> : (
                                <ul style={{ paddingLeft: '1.25rem', margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem' }}>
                                    {highlights.improve.slice(0, 10).map((p, i) => <li key={i}>{p}</li>)}
                                </ul>
                            )}
                        </div>

                        <div className="glass-card" style={{ padding: '1.5rem' }}>
                            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: 0, marginBottom: '1rem', color: 'var(--mood-good)' }}>
                                <BookOpen size={20} /> {t('report.learnedList')}
                            </h3>
                            {highlights.learned.length === 0 ? <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{t('report.noLearned')}</div> : (
                                <ul style={{ paddingLeft: '1.25rem', margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem' }}>
                                    {highlights.learned.slice(0, 10).map((p, i) => <li key={i}>{p}</li>)}
                                </ul>
                            )}
                        </div>

                    </div>
                </>
            )}
        </div>
    );
}
