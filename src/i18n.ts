export type Language = 'en' | 'zh' | 'de' | 'ja';

export const translations = {
    en: {
        app: {
            welcome: "Hi {name}, welcome back",
        },
        calendar: {
            today: "Today",
            mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat", sun: "Sun"
        },
        mood: {
            howWasDay: "How was your day?",
            excellent: "Excellent", good: "Good", neutral: "Neutral", bad: "Bad", terrible: "Terrible"
        },
        editor: {
            reflection: "{date} Reflection",
            praiseTitle: "🌟 Praise (What went well?)",
            praisePlaceholder: "I am proud of...",
            improveTitle: "🌱 Improve (What could be better?)",
            improvePlaceholder: "Next time I will...",
            summaryTitle: "📝 Summary (Key takeaway)",
            summaryPlaceholder: "Overall today was...",
            learnedTitle: "💡 Learned (New things)",
            learnedPlaceholder: "I learned that...",
            notesTitle: "📌 Notes (Reminders / Misc)",
            notesPlaceholder: "Don't forget to...",
            cancel: "Cancel",
            save: "Save Log"
        },
        settings: {
            title: "Settings",
            name: "Your Name",
            namePlaceholder: "How should I call you?",
            theme: "Theme",
            light: "Light", dark: "Dark", system: "System",
            primaryColor: "Primary Color",
            language: "Language",
            reminder: "Daily Reminder",
            enableNotification: "Enable notification",
            reminderNote: "Note: App must remain open/installed as PWA.",
            backup: "Data Backup",
            exportFile: "Export JSON",
            importFile: "Import JSON",
            close: "Close",
            saveChanges: "Save Changes",
            importSuccess: "Data imported successfully!",
            importFail: "Failed to import data. Invalid format."
        },
        report: {
            title: "Monthly Report",
            noEntries: "No entries found for this month.",
            startJournaling: "Start journaling to see your insights!",
            moodOverview: "Mood Overview",
            praiseList: "Praise",
            improveList: "Areas to Improve",
            learnedList: "Knowledge Learned",
            noPraise: "No praises recorded.",
            noImprove: "No improvements recorded.",
            noLearned: "No learnings recorded."
        }
    },
    zh: {
        app: {
            welcome: "你好 {name}，欢迎回来",
        },
        calendar: {
            today: "今天",
            mon: "一", tue: "二", wed: "三", thu: "四", fri: "五", sat: "六", sun: "日"
        },
        mood: {
            howWasDay: "今天过得怎么样？",
            excellent: "极好", good: "不错", neutral: "一般", bad: "糟糕", terrible: "极差"
        },
        editor: {
            reflection: "{date} 复盘记录",
            praiseTitle: "🌟 值得表扬 (今天有什么做得很棒？)",
            praisePlaceholder: "我为自己感到骄傲的是...",
            improveTitle: "🌱 需要改进 (有什么可以做得更好？)",
            improvePlaceholder: "下次我会...",
            summaryTitle: "📝 归纳总结 (核心心得)",
            summaryPlaceholder: "今天总的来说是...",
            learnedTitle: "💡 学到了什么 (新知识/新视野)",
            learnedPlaceholder: "我今天学到了...",
            notesTitle: "📌 备忘与注意 (随手记)",
            notesPlaceholder: "别忘了...",
            cancel: "取消",
            save: "保存记录"
        },
        settings: {
            title: "系统设置",
            name: "您的称呼",
            namePlaceholder: "我该如何称呼您？",
            theme: "外观主题",
            light: "浅色", dark: "深色", system: "跟随系统",
            primaryColor: "主色调",
            language: "显示语言",
            reminder: "每日提醒",
            enableNotification: "开启通知提醒",
            reminderNote: "注意：应用需要作为 PWA 安装或保持打开状态以接收通知。",
            backup: "数据安全与备份",
            exportFile: "导出 JSON",
            importFile: "导入 JSON",
            close: "关闭",
            saveChanges: "保存更改",
            importSuccess: "数据导入成功！",
            importFail: "数据导入失败，请检查文件格式是否正确。"
        },
        report: {
            title: "月度总结报表",
            noEntries: "本月还没有任何记录喔。",
            startJournaling: "开始书写日记，探索您的心灵洞察！",
            moodOverview: "情绪趋势概览",
            praiseList: "高光时刻 (表扬)",
            improveList: "待改进事项",
            learnedList: "新知与收获",
            noPraise: "暂无表扬记录。",
            noImprove: "暂无改进记录。",
            noLearned: "暂无学习记录。"
        }
    },
    de: {
        app: {
            welcome: "Hallo {name}, willkommen zurück",
        },
        calendar: {
            today: "Heute",
            mon: "Mo", tue: "Di", wed: "Mi", thu: "Do", fri: "Fr", sat: "Sa", sun: "So"
        },
        mood: {
            howWasDay: "Wie war dein Tag?",
            excellent: "Ausgezeichnet", good: "Gut", neutral: "Neutral", bad: "Schlecht", terrible: "Furchtbar"
        },
        editor: {
            reflection: "{date} Reflexion",
            praiseTitle: "🌟 Lob (Was lief gut?)",
            praisePlaceholder: "Ich bin stolz auf...",
            improveTitle: "🌱 Verbessern (Was könnte besser sein?)",
            improvePlaceholder: "Nächstes Mal werde ich...",
            summaryTitle: "📝 Zusammenfassung (Wichtigste Erkenntnis)",
            summaryPlaceholder: "Insgesamt war heute...",
            learnedTitle: "💡 Gelernt (Neue Dinge)",
            learnedPlaceholder: "Ich habe gelernt, dass...",
            notesTitle: "📌 Notizen (Erinnerungen / Sonstiges)",
            notesPlaceholder: "Nicht vergessen zu...",
            cancel: "Abbrechen",
            save: "Speichern"
        },
        settings: {
            title: "Einstellungen",
            name: "Dein Name",
            namePlaceholder: "Wie soll ich dich nennen?",
            theme: "Design",
            light: "Hell", dark: "Dunkel", system: "System",
            primaryColor: "Primärfarbe",
            language: "Sprache",
            reminder: "Tägliche Erinnerung",
            enableNotification: "Benachrichtigung aktivieren",
            reminderNote: "Hinweis: App muss geöffnet bleiben/als PWA installiert sein.",
            backup: "Datensicherung",
            exportFile: "JSON exportieren",
            importFile: "JSON importieren",
            close: "Schließen",
            saveChanges: "Änderungen speichern",
            importSuccess: "Daten erfolgreich importiert!",
            importFail: "Import fehlgeschlagen. Ungültiges Format."
        },
        report: {
            title: "Monatsbericht",
            noEntries: "Für diesen Monat wurden keine Einträge gefunden.",
            startJournaling: "Beginne mit dem Tagebuch, um deine Erkenntnisse zu sehen!",
            moodOverview: "Stimmungsübersicht",
            praiseList: "Lob",
            improveList: "Bereiche zur Verbesserung",
            learnedList: "Erworbenes Wissen",
            noPraise: "Kein Lob aufgezeichnet.",
            noImprove: "Keine Verbesserungen aufgezeichnet.",
            noLearned: "Kein Wissen aufgezeichnet."
        }
    },
    ja: {
        app: {
            welcome: "こんにちは、{name}さん、お帰りなさい",
        },
        calendar: {
            today: "今日",
            mon: "月", tue: "火", wed: "水", thu: "木", fri: "金", sat: "土", sun: "日"
        },
        mood: {
            howWasDay: "今日はどんな日でしたか？",
            excellent: "最高", good: "良い", neutral: "普通", bad: "悪い", terrible: "最悪"
        },
        editor: {
            reflection: "{date} の振り返り",
            praiseTitle: "🌟 褒め言葉 (良かったことは？)",
            praisePlaceholder: "誇りに思うことは...",
            improveTitle: "🌱 改善点 (もっと良くできることは？)",
            improvePlaceholder: "次回は...",
            summaryTitle: "📝 まとめ (本日の要点)",
            summaryPlaceholder: "全体的に今日は...",
            learnedTitle: "💡 学んだこと (新しい知識)",
            learnedPlaceholder: "学んだことは...",
            notesTitle: "📌 メモ (リマインダー / その他)",
            notesPlaceholder: "忘れずに...",
            cancel: "キャンセル",
            save: "保存する"
        },
        settings: {
            title: "設定",
            name: "お名前",
            namePlaceholder: "何とお呼びしましょうか？",
            theme: "テーマ",
            light: "ライト", dark: "ダーク", system: "システム",
            primaryColor: "テーマカラー",
            language: "言語",
            reminder: "毎日のリマインダー",
            enableNotification: "通知を有効にする",
            reminderNote: "注: PWAとしてインストールするか、開いたままにする必要があります。",
            backup: "データバックアップ",
            exportFile: "JSONをエクスポート",
            importFile: "JSONをインポート",
            close: "閉じる",
            saveChanges: "変更を保存",
            importSuccess: "データのインポートに成功しました！",
            importFail: "インポートに失敗しました。無効な形式です。"
        },
        report: {
            title: "月間レポート",
            noEntries: "今月のエントリは見つかりませんでした。",
            startJournaling: "日記をつけて洞察を深めましょう！",
            moodOverview: "気分の概要",
            praiseList: "褒め言葉",
            improveList: "改善すべき領域",
            learnedList: "学んだ知識",
            noPraise: "記録された褒め言葉はありません。",
            noImprove: "記録された改善点はありません。",
            noLearned: "記録された学習内容はありません。"
        }
    }
};
