import { useState, useEffect } from 'react';
import { Calendar, Settings, PieChart } from 'lucide-react';
import { useJournal, JournalProvider } from './context/JournalContext';
import CalendarView from './components/CalendarView';
import DayEditor from './components/DayEditor';
import SettingsModal from './components/SettingsModal';
import ReportView from './components/ReportView';
import WelcomeView from './components/WelcomeView';

type ViewMode = 'calendar' | 'report';

function AppContent() {
    const { profile, t } = useJournal();
    const [view, setView] = useState<ViewMode>('calendar');
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [showWelcome, setShowWelcome] = useState(!profile.name);

    // Apply theme
    useEffect(() => {
        const root = document.documentElement;
        if (profile.theme === 'dark' || (profile.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            root.setAttribute('data-theme', 'dark');
        } else {
            root.removeAttribute('data-theme');
        }
        root.style.setProperty('--primary', profile.primaryColor);
    }, [profile.theme, profile.primaryColor]);

    // Apply reminder (simplified push logic or interval check)
    useEffect(() => {
        if (!profile.reminderEnabled || !profile.reminderTime) return;

        // Check permission
        if ('Notification' in window && Notification.permission !== 'granted') {
            Notification.requestPermission();
        }

        const interval = setInterval(() => {
            const now = new Date();
            const current = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
            if (current === profile.reminderTime && now.getSeconds() < 10) {
                if ('Notification' in window && Notification.permission === 'granted') {
                    new Notification('Aura Calendar', {
                        body: '时间到了！来记录一下今天的心情和感悟吧。',
                        icon: '/vite.svg'
                    });
                }
            }
        }, 10000); // Check every 10s

        return () => clearInterval(interval);
    }, [profile.reminderEnabled, profile.reminderTime]);

    if (showWelcome) {
        return <WelcomeView onComplete={() => setShowWelcome(false)} />;
    }

    return (
        <div className="app-container">
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 700 }}>Aura</h1>
                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{t('app.welcome', { name: profile.name })}</p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                        className="btn-icon"
                        onClick={() => setView('calendar')}
                        style={{ color: view === 'calendar' ? 'var(--primary)' : 'var(--text-secondary)' }}
                    >
                        <Calendar size={20} />
                    </button>
                    <button
                        className="btn-icon"
                        onClick={() => setView('report')}
                        style={{ color: view === 'report' ? 'var(--primary)' : 'var(--text-secondary)' }}
                    >
                        <PieChart size={20} />
                    </button>
                    <button className="btn-icon" onClick={() => setIsSettingsOpen(true)}>
                        <Settings size={20} />
                    </button>
                </div>
            </header>

            <main className="animate-fade-in">
                {view === 'calendar' && (
                    <CalendarView onSelectDate={(date) => setSelectedDate(date)} />
                )}
                {view === 'report' && (
                    <ReportView />
                )}
            </main>

            {/* Modals */}
            {selectedDate && (
                <DayEditor
                    date={selectedDate}
                    onClose={() => setSelectedDate(null)}
                />
            )}

            {isSettingsOpen && (
                <SettingsModal onClose={() => setIsSettingsOpen(false)} />
            )}
        </div>
    );
}

export default function App() {
    return (
        <JournalProvider>
            <AppContent />
        </JournalProvider>
    );
}
