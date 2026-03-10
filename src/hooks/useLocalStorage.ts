import { useState, useEffect } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
    // 懒初始化，避免 SSR 环境报错，尽管我们是纯客户端应用
    const [storedValue, setStoredValue] = useState<T>(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.error('Error reading localStorage key', key, error);
            return initialValue;
        }
    });

    // 当 storedValue 变化时同步到 localStorage
    useEffect(() => {
        try {
            if (typeof window !== 'undefined') {
                window.localStorage.setItem(key, JSON.stringify(storedValue));
            }
        } catch (error) {
            console.error('Error setting localStorage key', key, error);
        }
    }, [key, storedValue]);

    return [storedValue, setStoredValue] as const;
}
