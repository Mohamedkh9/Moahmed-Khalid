
import React, { useContext } from 'react';
import { TrackerContext } from '../context/TrackerContext';
import { Entry } from '../types';

const WeightChange: React.FC<{ change: number | null }> = ({ change }) => {
    if (change === null) {
        return <span className="text-sm text-gray-500">-</span>;
    }
    const isLoss = change < 0;
    const isGain = change > 0;
    const color = isLoss ? 'text-green-600' : isGain ? 'text-red-600' : 'text-gray-500';
    const sign = isLoss ? '' : isGain ? '+' : '';
    
    return (
        <span className={`font-bold ${color}`}>
            {sign}{change.toFixed(1)} كجم
        </span>
    );
};

const HistoryItem: React.FC<{ entry: Entry, previousEntry?: Entry }> = ({ entry, previousEntry }) => {
    const weightChange = previousEntry ? entry.weight - previousEntry.weight : null;
    
    return (
        <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="flex justify-between items-center mb-2">
                <p className="font-bold text-lg text-gray-800">{new Date(entry.date).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <WeightChange change={weightChange} />
            </div>
            <div className="border-t pt-2 mt-2 text-sm text-gray-600 grid grid-cols-3 gap-2 text-center">
                <div>
                    <p className="font-semibold">{entry.weight.toFixed(1)}</p>
                    <p className="text-xs text-gray-500">كجم</p>
                </div>
                 <div>
                    <p className="font-semibold">{entry.waterLiters}</p>
                    <p className="text-xs text-gray-500">لتر ماء</p>
                </div>
                <div>
                    <p className="font-semibold">{entry.walkMinutes}</p>
                    <p className="text-xs text-gray-500">دقيقة مشي</p>
                </div>
            </div>
            {entry.notes && <p className="text-xs text-gray-500 mt-2 bg-gray-50 p-2 rounded">ملاحظات: {entry.notes}</p>}
        </div>
    );
};

export default function History() {
    const { entries } = useContext(TrackerContext);

    if (entries.length === 0) {
        return (
            <div className="text-center p-8 bg-white rounded-xl shadow-md">
                <h1 className="text-2xl font-bold text-gray-800 mb-4">لا توجد سجلات بعد</h1>
                <p className="text-gray-600">ابدأ بإضافة أول سجل لك من الشاشة الرئيسية.</p>
            </div>
        );
    }
    
    return (
        <div className="space-y-4">
            <h1 className="text-3xl font-bold text-center text-gray-800 mb-4">سجل الإدخالات</h1>
            {entries.map((entry, index) => (
                <HistoryItem 
                    key={entry.id} 
                    entry={entry} 
                    previousEntry={entries[index + 1]} 
                />
            ))}
        </div>
    );
}
