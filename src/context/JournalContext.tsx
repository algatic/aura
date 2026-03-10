import React, { createContext, useContext, ReactNode, useCallback } from 'react';
import { DailyLog, UserProfile } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

import { translations, Language } from '../i18n';

interface JournalContextType {
    logs: Record<string, DailyLog>;
    profile: UserProfile;
    t: (keyPath: string, variables?: Record<string, string>) => string;
    saveLog: (date: string, log: Omit<DailyLog, 'id' | 'createdAt' | 'updatedAt'>) => void;
    updateProfile: (updates: Partial<UserProfile>) => void;
    exportData: () => void;
    importData: (jsonData: string) => boolean;
}

const defaultProfile: UserProfile = {
    name: 'User',
    theme: 'system',
    primaryColor: '#6366f1',
    language: 'zh',
    reminderEnabled: false,
    reminderTime: '20:00'
};

const JournalContext = createContext<JournalContextType | undefined>(undefined);

export function JournalProvider({ children }: { children: ReactNode }) {
    const [logs, setLogs] = useLocalStorage<Record<string, DailyLog>>('aura_logs', {});
    const [profile, setProfile] = useLocalStorage<UserProfile>('aura_profile', defaultProfile);

    const lang = profile.language || 'zh';
    const t = useCallback((keyPath: string, variables?: Record<string, string>) => {
        const keys = keyPath.split('.');
        let result: any = translations[lang];
        for (const k of keys) {
            if (result) result = result[k];
        }
        let text = typeof result === 'string' ? result : keyPath;
        if (variables) {
            Object.entries(variables).forEach(([k, v]) => {
                text = text.replace(`{${k}}`, v);
            });
        }
        return text;
    }, [lang]);

    const saveLog = useCallback((date: string, logData: Omit<DailyLog, 'id' | 'createdAt' | 'updatedAt'>) => {
        setLogs(prev => {
            const existing = prev[date];
            return {
                ...prev,
                [date]: {
                    ...logData,
                    id: date,
                    createdAt: existing ? existing.createdAt : Date.now(),
                    updatedAt: Date.now()
                }
            };
        });
    }, [setLogs]);

    const updateProfile = useCallback((updates: Partial<UserProfile>) => {
        setProfile(prev => ({ ...prev, ...updates }));
    }, [setProfile]);

    const exportData = useCallback(() => {
        const data = JSON.stringify({ logs, profile }, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `aura-backup-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }, [logs, profile]);

    const importData = useCallback((jsonData: string) => {
        try {
            const data = JSON.parse(jsonData);
            if (data.logs && data.profile) {
                setLogs(data.logs);
                setProfile(data.profile);
                return true;
            }
            return false;
        } catch (e) {
            console.error('Import failed', e);
            return false;
        }
    }, [setLogs, setProfile]);

    return (
        <JournalContext.Provider value={{ logs, profile, t, saveLog, updateProfile, exportData, importData }}>
            {children}
        </JournalContext.Provider>
    );
}

export function useJournal() {
    const ctx = useContext(JournalContext);
    if (!ctx) throw new Error('useJournal must be used within JournalProvider');
    return ctx;
}
