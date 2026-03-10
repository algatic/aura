import React, { useState, useEffect } from 'react';
import { useJournal } from '../context/JournalContext';
import { X, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { DailyLog, Mood } from '../types';

interface DayEditorProps {
    date: string;
    onClose: () => void;
}

const moods: { value: Mood; emoji: string; label: string; color: string }[] = [
    { value: 'excellent', emoji: '🤩', label: 'mood.excellent', color: 'var(--mood-excellent)' },
    { value: 'good', emoji: '🙂', label: 'mood.good', color: 'var(--mood-good)' },
    { value: 'neutral', emoji: '😐', label: 'mood.neutral', color: 'var(--mood-neutral)' },
    { value: 'bad', emoji: '😞', label: 'mood.bad', color: 'var(--mood-bad)' },
    { value: 'terrible', emoji: '😭', label: 'mood.terrible', color: 'var(--mood-terrible)' }
];

export default function DayEditor({ date, onClose }: DayEditorProps) {
    const { logs, saveLog, t } = useJournal();
    const existingLog = logs[date];

    const [mood, setMood] = useState<Mood | null>(existingLog?.mood || null);
    const [praise, setPraise] = useState(existingLog?.praise || '');
    const [improve, setImprove] = useState(existingLog?.improve || '');
    const [summary, setSummary] = useState(existingLog?.summary || '');
    const [learned, setLearned] = useState(existingLog?.learned || '');
    const [notes, setNotes] = useState(existingLog?.notes || '');
    const [isSaving, setIsSaving] = useState(false);

    // Focus lock and escape to close
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    const handleSave = () => {
        setIsSaving(true);

        saveLog(date, {
            date,
            mood,
            praise,
            improve,
            summary,
            learned,
            notes
        });

        // Fire confetti if there is mood or summary
        if (mood === 'excellent' || summary.trim().length > 5) {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#6366f1', '#10b981', '#f59e0b']
            });
        }

        setTimeout(() => {
            onClose();
        }, 400); // small delay to see the checkmark or just close
    };

    return (
        <div style={{
            position: 'fixed', inset: 0, zIndex: 50,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)'
        }}>
            <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                className="glass-panel"
                style={{
                    width: '90%', maxWidth: '600px', maxHeight: '90vh',
                    display: 'flex', flexDirection: 'column',
                    backgroundColor: 'var(--bg-color)' // slight solid to avoid hard to read
                }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', borderBottom: '1px solid var(--surface-border)' }}>
                    <h2 style={{ margin: 0, fontSize: '1.25rem' }}>{t('editor.reflection', { date })}</h2>
                    <button className="btn-icon" onClick={onClose}><X size={20} /></button>
                </div>

                <div style={{ padding: '1.5rem', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                    {/* Mood Selector */}
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600 }}>{t('mood.howWasDay')}</label>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                            {moods.map(m => (
                                <button
                                    key={m.value}
                                    onClick={() => setMood(m.value)}
                                    style={{
                                        flex: 1, minWidth: '60px', padding: '0.75rem 0.5rem',
                                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem',
                                        background: mood === m.value ? m.color + '33' : 'var(--surface)',
                                        border: `2px solid ${mood === m.value ? m.color : 'transparent'}`,
                                        borderRadius: 'var(--radius-md)',
                                        transition: 'all 0.2s ease'
                                    }}
                                >
                                    <span style={{ fontSize: '1.75rem' }}>{m.emoji}</span>
                                    <span style={{ fontSize: '0.75rem', fontWeight: mood === m.value ? 600 : 400 }}>{t(m.label)}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--mood-excellent)' }}>{t('editor.praiseTitle')}</label>
                        <textarea
                            placeholder={t('editor.praisePlaceholder')}
                            value={praise} onChange={e => setPraise(e.target.value)}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--mood-bad)' }}>{t('editor.improveTitle')}</label>
                        <textarea
                            placeholder={t('editor.improvePlaceholder')}
                            value={improve} onChange={e => setImprove(e.target.value)}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--primary)' }}>{t('editor.summaryTitle')}</label>
                        <textarea
                            placeholder={t('editor.summaryPlaceholder')}
                            value={summary} onChange={e => setSummary(e.target.value)}
                            style={{ minHeight: '100px' }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--mood-good)' }}>{t('editor.learnedTitle')}</label>
                        <textarea
                            placeholder={t('editor.learnedPlaceholder')}
                            value={learned} onChange={e => setLearned(e.target.value)}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{t('editor.notesTitle')}</label>
                        <textarea
                            placeholder={t('editor.notesPlaceholder')}
                            value={notes} onChange={e => setNotes(e.target.value)}
                        />
                    </div>

                </div>

                <div style={{ padding: '1.5rem', borderTop: '1px solid var(--surface-border)', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                    <button onClick={onClose} style={{ padding: '0.5rem 1rem', background: 'transparent', color: 'var(--text-secondary)' }}>{t('editor.cancel')}</button>
                    <button
                        onClick={handleSave}
                        className="btn-primary"
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        disabled={isSaving}
                    >
                        {isSaving ? <Check size={18} /> : t('editor.save')}
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
