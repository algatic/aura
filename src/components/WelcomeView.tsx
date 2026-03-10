import { useState } from 'react';
import { useJournal } from '../context/JournalContext';
import { motion } from 'framer-motion';
import { Sparkles, Globe, ArrowRight } from 'lucide-react';

export default function WelcomeView({ onComplete }: { onComplete: () => void }) {
    const { profile, updateProfile } = useJournal();
    const [name, setName] = useState('');
    const [language, setLanguage] = useState(profile.language);

    const handleStart = () => {
        if (!name.trim()) return;
        updateProfile({ name: name.trim(), language });
        onComplete();
    };

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'var(--background)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '2rem', zIndex: 9999
        }}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="glass-card animate-fade-in"
                style={{
                    maxWidth: '500px', width: '100%', padding: '3rem 2rem',
                    display: 'flex', flexDirection: 'column', alignItems: 'center',
                    textAlign: 'center', gap: '2rem'
                }}
            >
                <div style={{
                    width: '80px', height: '80px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--primary), #ec4899)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', marginBottom: '1rem',
                    boxShadow: '0 10px 25px -5px rgba(139, 92, 246, 0.5)'
                }}>
                    <Sparkles size={40} />
                </div>

                <div>
                    <h1 style={{ fontSize: '2rem', margin: '0 0 0.5rem 0', fontWeight: 800 }}>
                        {language === 'zh' ? '欢迎来到 Aura' :
                            language === 'en' ? 'Welcome to Aura' :
                                language === 'de' ? 'Willkommen bei Aura' :
                                    'Auraへようこそ'}
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', margin: 0 }}>
                        {language === 'zh' ? '您的专属心灵日历与情绪捕手' :
                            language === 'en' ? 'Your mindful calendar and mood tracker' :
                                language === 'de' ? 'Ihr achtsamer Kalender und Stimmungstracker' :
                                    'あなたの専用カレンダーと気分トラッカー'}
                    </p>
                </div>

                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'left' }}>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                            {language === 'zh' ? '该如何称呼您？' :
                                language === 'en' ? 'How should we call you?' :
                                    language === 'de' ? 'Wie dürfen wir Sie nennen?' :
                                        'お名前は何ですか？'}
                        </label>
                        <input
                            type="text"
                            placeholder={
                                language === 'zh' ? '输入您的昵称...' :
                                    language === 'en' ? 'Enter your name...' :
                                        language === 'de' ? 'Ihren Namen eingeben...' :
                                            'ニックネームを入力...'
                            }
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleStart()}
                            style={{ width: '100%', fontSize: '1.1rem', padding: '1rem' }}
                            autoFocus
                        />
                    </div>

                    <div>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                            <Globe size={18} />
                            {language === 'zh' ? '选择语言' :
                                language === 'en' ? 'Select Language' :
                                    language === 'de' ? 'Sprache wählen' :
                                        '言語を選択'}
                        </label>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                            <button
                                className={language === 'zh' ? 'btn-primary' : 'btn-secondary'}
                                onClick={() => setLanguage('zh')}
                                style={{ padding: '0.75rem' }}
                            >简体中文</button>
                            <button
                                className={language === 'en' ? 'btn-primary' : 'btn-secondary'}
                                onClick={() => setLanguage('en')}
                                style={{ padding: '0.75rem' }}
                            >English</button>
                            <button
                                className={language === 'de' ? 'btn-primary' : 'btn-secondary'}
                                onClick={() => setLanguage('de')}
                                style={{ padding: '0.75rem' }}
                            >Deutsch</button>
                            <button
                                className={language === 'ja' ? 'btn-primary' : 'btn-secondary'}
                                onClick={() => setLanguage('ja')}
                                style={{ padding: '0.75rem' }}
                            >日本語</button>
                        </div>
                    </div>

                </div>

                <button
                    className="btn-primary"
                    onClick={handleStart}
                    disabled={!name.trim()}
                    style={{
                        width: '100%', padding: '1rem', fontSize: '1.2rem',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                        marginTop: '1rem',
                        opacity: !name.trim() ? 0.5 : 1,
                        cursor: !name.trim() ? 'not-allowed' : 'pointer'
                    }}
                >
                    {language === 'zh' ? '开启旅程' :
                        language === 'en' ? 'Start Journey' :
                            language === 'de' ? 'Reise beginnen' :
                                '旅を始める'}
                    <ArrowRight size={20} />
                </button>

                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0, marginTop: '1rem' }}>
                    {language === 'zh' ? '🔒 所有数据均通过浏览器安全存储在您本地。' :
                        language === 'en' ? '🔒 All data is securely stored locally in your browser.' :
                            language === 'de' ? '🔒 Alle Daten werden sicher lokal in Ihrem Browser gespeichert.' :
                                '🔒 すべてのデータはブラウザ内に安全にローカル保存されます。'}
                </p>

            </motion.div>
        </div>
    );
}
