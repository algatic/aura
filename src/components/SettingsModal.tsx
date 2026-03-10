import React, { useState } from 'react';
import { useJournal } from '../context/JournalContext';
import { X, Download, Upload, Moon, Sun, Monitor } from 'lucide-react';
import { motion } from 'framer-motion';
import { Language } from '../i18n';

export default function SettingsModal({ onClose }: { onClose: () => void }) {
    const { profile, updateProfile, exportData, importData, t } = useJournal();

    const [name, setName] = useState(profile.name);
    const [theme, setTheme] = useState(profile.theme);
    const [primaryColor, setPrimaryColor] = useState(profile.primaryColor);
    const [language, setLanguage] = useState<Language>(profile.language || 'zh');
    const [reminderEnabled, setReminderEnabled] = useState(profile.reminderEnabled);
    const [reminderTime, setReminderTime] = useState(profile.reminderTime);
    const [importStatus, setImportStatus] = useState<string>('');

    const colors = [
        '#6366f1', // Indigo
        '#3b82f6', // Blue
        '#10b981', // Emerald
        '#f59e0b', // Amber
        '#ef4444', // Red
        '#8b5cf6', // Violet
        '#ec4899', // Pink
    ];

    const handleSave = () => {
        updateProfile({
            name,
            theme,
            primaryColor,
            language,
            reminderEnabled,
            reminderTime
        });
        onClose();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const content = event.target?.result as string;
            const success = importData(content);
            if (success) {
                setImportStatus(t('settings.importSuccess'));
                setTimeout(() => setImportStatus(''), 3000);
            } else {
                setImportStatus(t('settings.importFail'));
            }
        };
        reader.readAsText(file);
    };

    return (
        <div style={{
            position: 'fixed', inset: 0, zIndex: 60,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)'
        }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-panel"
                style={{
                    width: '90%', maxWidth: '500px', maxHeight: '90vh',
                    display: 'flex', flexDirection: 'column',
                    backgroundColor: 'var(--bg-color)'
                }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', borderBottom: '1px solid var(--surface-border)' }}>
                    <h2 style={{ margin: 0, fontSize: '1.25rem' }}>{t('settings.title')}</h2>
                    <button className="btn-icon" onClick={onClose}><X size={20} /></button>
                </div>

                <div style={{ padding: '1.5rem', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                    {/* Profile Name */}
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>{t('settings.name')}</label>
                        <input
                            type="text"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder={t('settings.namePlaceholder')}
                        />
                    </div>

                    {/* Theme */}
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>{t('settings.theme')}</label>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button
                                onClick={() => setTheme('light')}
                                style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--radius-md)', background: theme === 'light' ? 'var(--primary-light)' : 'var(--surface)', border: `1px solid ${theme === 'light' ? 'var(--primary)' : 'var(--surface-border)'}` }}
                            >
                                <Sun size={20} style={{ margin: '0 auto' }} />
                                <div style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>{t('settings.light')}</div>
                            </button>
                            <button
                                onClick={() => setTheme('dark')}
                                style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--radius-md)', background: theme === 'dark' ? 'var(--primary-light)' : 'var(--surface)', border: `1px solid ${theme === 'dark' ? 'var(--primary)' : 'var(--surface-border)'}` }}
                            >
                                <Moon size={20} style={{ margin: '0 auto' }} />
                                <div style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>{t('settings.dark')}</div>
                            </button>
                            <button
                                onClick={() => setTheme('system')}
                                style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--radius-md)', background: theme === 'system' ? 'var(--primary-light)' : 'var(--surface)', border: `1px solid ${theme === 'system' ? 'var(--primary)' : 'var(--surface-border)'}` }}
                            >
                                <Monitor size={20} style={{ margin: '0 auto' }} />
                                <div style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>{t('settings.system')}</div>
                            </button>
                        </div>
                    </div>

                    {/* Color */}
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>{t('settings.primaryColor')}</label>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            {colors.map(c => (
                                <button
                                    key={c}
                                    onClick={() => setPrimaryColor(c)}
                                    style={{
                                        width: '32px', height: '32px', borderRadius: '50%', background: c,
                                        border: primaryColor === c ? '2px solid var(--text-primary)' : '2px solid transparent',
                                        outlineOffset: '2px', outline: primaryColor === c ? `2px solid ${c}` : 'none'
                                    }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Language Selection */}
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>{t('settings.language')}</label>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            {[
                                { val: 'en', label: 'English' },
                                { val: 'zh', label: '简体中文' },
                                { val: 'de', label: 'Deutsch' },
                                { val: 'ja', label: '日本語' }
                            ].map(lg => (
                                <button
                                    key={lg.val}
                                    onClick={() => setLanguage(lg.val as Language)}
                                    style={{
                                        flex: 1, padding: '0.5rem', borderRadius: 'var(--radius-md)', fontSize: '0.9rem',
                                        background: language === lg.val ? 'var(--primary)' : 'var(--surface)',
                                        color: language === lg.val ? 'white' : 'var(--text-primary)',
                                        border: '1px solid var(--surface-border)'
                                    }}
                                >
                                    {lg.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Reminder */}
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>{t('settings.reminder')}</label>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--surface)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                            <input
                                type="checkbox"
                                checked={reminderEnabled}
                                onChange={e => setReminderEnabled(e.target.checked)}
                                style={{ width: '1.25rem', height: '1.25rem' }}
                            />
                            <span style={{ flex: 1 }}>{t('settings.enableNotification')}</span>
                            {reminderEnabled && (
                                <input
                                    type="time"
                                    value={reminderTime}
                                    onChange={e => setReminderTime(e.target.value)}
                                    style={{ width: '100px' }}
                                />
                            )}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>{t('settings.reminderNote')}</div>
                    </div>

                    {/* Data Control */}
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>{t('settings.backup')}</label>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button onClick={exportData} className="btn-secondary" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.75rem', background: 'var(--surface)', border: '1px solid var(--surface-border)', borderRadius: 'var(--radius-md)' }}>
                                <Download size={18} /> {t('settings.exportFile')}
                            </button>
                            <label className="btn-secondary" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.75rem', background: 'var(--surface)', border: '1px solid var(--surface-border)', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}>
                                <Upload size={18} /> {t('settings.importFile')}
                                <input type="file" accept=".json" style={{ display: 'none' }} onChange={handleFileChange} />
                            </label>
                        </div>
                        {importStatus && <div style={{ fontSize: '0.85rem', marginTop: '0.5rem', color: importStatus.includes('success') || importStatus.includes('成功') ? 'var(--mood-excellent)' : 'var(--mood-terrible)' }}>{importStatus}</div>}
                    </div>

                </div>

                <div style={{ padding: '1.5rem', borderTop: '1px solid var(--surface-border)', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                    <button onClick={onClose} style={{ padding: '0.5rem 1rem', background: 'transparent', color: 'var(--text-secondary)' }}>{t('settings.close')}</button>
                    <button onClick={handleSave} className="btn-primary">{t('settings.saveChanges')}</button>
                </div>
            </motion.div>
        </div>
    );
}
