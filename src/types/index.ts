export type Mood = 'excellent' | 'good' | 'neutral' | 'bad' | 'terrible';

export interface DailyLog {
    id: string; // YYYY-MM-DD
    date: string; // ISO string or YYYY-MM-DD
    mood: Mood | null;
    praise: string;     // 今日值得表扬的事情
    improve: string;    // 今日需要改进的事情
    summary: string;    // 总结
    learned: string;    // 学到的什么
    notes: string;      // 注意/备忘的地方
    createdAt: number;
    updatedAt: number;
}

export interface UserProfile {
    name: string;
    theme: 'light' | 'dark' | 'system';
    primaryColor: string;
    language: import('../i18n').Language;
    reminderEnabled: boolean;
    reminderTime: string; // HH:mm
}

export interface JournalState {
    logs: Record<string, DailyLog>;
    profile: UserProfile;
}
