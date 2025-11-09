
import React, { createContext, useState, useEffect, useMemo, useCallback, ReactNode } from 'react';
import { Entry, Settings, Stats, CompletedMeals } from '../types';

interface TrackerContextType {
    entries: Entry[];
    settings: Settings;
    stats: Stats;
    completedMeals: CompletedMeals;
    addEntry: (entry: Omit<Entry, 'id'>) => string;
    updateSettings: (newSettings: Partial<Settings>) => void;
    toggleMealCompletion: (mealId: string) => void;
    importData: (csv: string) => void;
    exportData: () => string;
    resetData: () => void;
    isInitialSetup: boolean;
}

const getTodayDateString = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const defaultSettings: Settings = {
    startWeight: 0,
    goalWeight: 0,
    startDate: getTodayDateString(),
    walkReminderTime: '17:00',
    waterReminderTime: '10:00',
};

export const TrackerContext = createContext<TrackerContextType>({} as TrackerContextType);

export const TrackerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [entries, setEntries] = useState<Entry[]>(() => {
        try {
            const localData = window.localStorage.getItem('weightTrackerEntries');
            return localData ? JSON.parse(localData) : [];
        } catch (error) {
            console.error("Error parsing entries from localStorage", error);
            return [];
        }
    });

    const [settings, setSettings] = useState<Settings>(() => {
        try {
            const localData = window.localStorage.getItem('weightTrackerSettings');
            return localData ? { ...defaultSettings, ...JSON.parse(localData) } : defaultSettings;
        } catch (error) {
            console.error("Error parsing settings from localStorage", error);
            return defaultSettings;
        }
    });

    const [completedMeals, setCompletedMeals] = useState<CompletedMeals>(() => {
        try {
            const localData = window.localStorage.getItem('weightTrackerCompletedMeals');
            return localData ? JSON.parse(localData) : {};
        } catch (error) {
            console.error("Error parsing completed meals from localStorage", error);
            return {};
        }
    });
    
    const isInitialSetup = useMemo(() => settings.startWeight === 0 || settings.goalWeight === 0, [settings]);

    useEffect(() => {
        window.localStorage.setItem('weightTrackerEntries', JSON.stringify(entries));
    }, [entries]);

    useEffect(() => {
        window.localStorage.setItem('weightTrackerSettings', JSON.stringify(settings));
    }, [settings]);

    useEffect(() => {
        window.localStorage.setItem('weightTrackerCompletedMeals', JSON.stringify(completedMeals));
    }, [completedMeals]);

    const sortedEntries = useMemo(() => 
        [...entries].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()), 
    [entries]);

    const addEntry = useCallback((newEntryData: Omit<Entry, 'id'>): string => {
        const { date } = newEntryData;
        const existingEntryIndex = entries.findIndex(e => e.date === date);

        let newEntries: Entry[];
        if (existingEntryIndex > -1) {
            newEntries = [...entries];
            newEntries[existingEntryIndex] = { ...newEntries[existingEntryIndex], ...newEntryData };
        } else {
            const newEntry: Entry = {
                id: new Date().toISOString(),
                ...newEntryData,
            };
            newEntries = [...entries, newEntry];
        }

        // Auto-set start weight/date if not set
        if (settings.startWeight === 0 && newEntries.length > 0) {
            const firstEntry = [...newEntries].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];
            setSettings(s => ({
                ...s,
                startWeight: firstEntry.weight,
                startDate: firstEntry.date,
            }));
        }

        setEntries(newEntries);

        // Generate encouragement message
        const sorted = [...newEntries].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        const currentEntryIndex = sorted.findIndex(e => e.date === date);

        if (sorted.length < 2 || currentEntryIndex === sorted.length - 1) {
            return "بداية رائعة! استمر في التقدم نحو هدفك.";
        }
        
        const currentWeight = sorted[currentEntryIndex].weight;
        const previousWeight = sorted[currentEntryIndex + 1].weight;
        const diff = previousWeight - currentWeight;

        if (diff > 0) {
            return `ممتاز! لقد خسرت ${diff.toFixed(1)} كجم. استمر على هذا المنوال!`;
        } else if (diff < 0) {
            return `لا بأس، قد تحدث بعض الزيادة. ركز على الأهداف الأسبوعية واستمر في المحاولة. يمكنك اقتراح المشي لمدة ١٠ دقائق إضافية غدًا.`;
        } else {
            return "حافظت على وزنك، وهذا جيد أيضاً! الثبات خطوة نحو النجاح.";
        }
    }, [entries, settings.startWeight]);


    const updateSettings = useCallback((newSettings: Partial<Settings>) => {
        setSettings(prev => ({ ...prev, ...newSettings }));
    }, []);

    const toggleMealCompletion = useCallback((mealId: string) => {
        setCompletedMeals(prev => {
            const newCompleted = { ...prev };
            if (newCompleted[mealId]) {
                delete newCompleted[mealId];
            } else {
                newCompleted[mealId] = true;
            }
            return newCompleted;
        });
    }, []);

    const stats = useMemo<Stats>(() => {
        if (sortedEntries.length === 0 || settings.startWeight === 0) {
            return { currentWeight: settings.startWeight || 0, weightChange: 0, averageWeeklyLoss: 0, fourWeekProjection: settings.startWeight || 0 };
        }

        const currentWeight = sortedEntries[0].weight;
        const weightChange = currentWeight - settings.startWeight;

        const startDate = new Date(settings.startDate);
        const today = new Date();
        const weeksElapsed = Math.max(1, (today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 7));
        
        const totalLoss = settings.startWeight - currentWeight;
        const averageWeeklyLoss = totalLoss > 0 ? totalLoss / weeksElapsed : 0;
        
        const fourWeekProjection = currentWeight - (averageWeeklyLoss * 4);

        return {
            currentWeight,
            weightChange,
            averageWeeklyLoss,
            fourWeekProjection,
        };
    }, [sortedEntries, settings]);

    const exportData = useCallback(() => {
        const header = "date,weight,waterLiters,walkMinutes,notes\n";
        const csvRows = entries.map(e => 
            `${e.date},${e.weight},${e.waterLiters},${e.walkMinutes},"${e.notes || ''}"`
        );
        return header + csvRows.join('\n');
    }, [entries]);

    const importData = useCallback((csv: string) => {
        try {
            const lines = csv.split('\n');
            const header = lines[0].split(',').map(h => h.trim());
            const expectedHeader = ["date", "weight", "waterLiters", "walkMinutes", "notes"];
            if (JSON.stringify(header) !== JSON.stringify(expectedHeader)) {
                throw new Error("CSV header does not match expected format.");
            }

            // FIX: Add explicit return type `Entry | null` to the map function to help TypeScript's inference.
            const importedEntries: Entry[] = lines.slice(1).map((line, index): Entry | null => {
                if (!line.trim()) return null;
                const values = line.split(',');
                return {
                    id: new Date().toISOString() + index,
                    date: values[0],
                    weight: parseFloat(values[1]),
                    waterLiters: parseFloat(values[2]),
                    walkMinutes: parseInt(values[3]),
                    notes: values[4]?.replace(/"/g, ''),
                };
            }).filter((e): e is Entry => e !== null);
            
            setEntries(importedEntries);
            alert(`تم استيراد ${importedEntries.length} سجل بنجاح!`);
        } catch (error) {
            alert("فشل استيراد البيانات. يرجى التحقق من تنسيق ملف CSV.");
            console.error("CSV import error:", error);
        }
    }, []);
    
    const resetData = useCallback(() => {
        if (window.confirm("هل أنت متأكد أنك تريد حذف جميع البيانات؟ لا يمكن التراجع عن هذا الإجراء.")) {
            setEntries([]);
            setSettings(defaultSettings);
            setCompletedMeals({});
        }
    }, []);

    const value = {
        entries: sortedEntries,
        settings,
        stats,
        completedMeals,
        addEntry,
        updateSettings,
        toggleMealCompletion,
        importData,
        exportData,
        resetData,
        isInitialSetup,
    };

    return <TrackerContext.Provider value={value}>{children}</TrackerContext.Provider>;
};
