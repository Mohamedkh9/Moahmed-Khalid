
import React, { useContext, useState, ChangeEvent } from 'react';
import { TrackerContext } from '../context/TrackerContext';
import { Settings as SettingsType } from '../types';

export default function Settings() {
    const { settings, updateSettings, exportData, importData, resetData } = useContext(TrackerContext);
    const [localSettings, setLocalSettings] = useState<SettingsType>(settings);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setLocalSettings(prev => ({
            ...prev,
            [name]: name === 'startWeight' || name === 'goalWeight' ? parseFloat(value) : value
        }));
    };

    const handleSave = () => {
        updateSettings(localSettings);
        alert('تم حفظ الإعدادات بنجاح!');
    };

    const handleExport = () => {
        const csvData = exportData();
        const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", `weight_tracker_backup_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleImport = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const csv = event.target?.result as string;
                importData(csv);
            };
            reader.readAsText(file);
        }
    };

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-center text-gray-800">الإعدادات</h1>

            <div className="bg-white p-6 rounded-xl shadow-md space-y-4">
                <h2 className="text-xl font-bold text-gray-700 border-b pb-2">الأهداف</h2>
                <div>
                    <label htmlFor="startWeight" className="block text-sm font-medium text-gray-600 mb-1">وزن البداية (كجم)</label>
                    <input type="number" step="0.1" name="startWeight" value={localSettings.startWeight} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
                </div>
                 <div>
                    <label htmlFor="startDate" className="block text-sm font-medium text-gray-600 mb-1">تاريخ البدء</label>
                    <input type="date" name="startDate" value={localSettings.startDate} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                    <label htmlFor="goalWeight" className="block text-sm font-medium text-gray-600 mb-1">الوزن الهدف (كجم)</label>
                    <input type="number" step="0.1" name="goalWeight" value={localSettings.goalWeight} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md space-y-4">
                <h2 className="text-xl font-bold text-gray-700 border-b pb-2">التذكيرات</h2>
                <div>
                    <label htmlFor="walkReminderTime" className="block text-sm font-medium text-gray-600 mb-1">تذكير المشي اليومي</label>
                    <input type="time" name="walkReminderTime" value={localSettings.walkReminderTime} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                    <label htmlFor="waterReminderTime" className="block text-sm font-medium text-gray-600 mb-1">تذكير شرب الماء</label>
                    <input type="time" name="waterReminderTime" value={localSettings.waterReminderTime} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
                </div>
            </div>

            <button onClick={handleSave} className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700">
                حفظ الإعدادات
            </button>
            
            <div className="bg-white p-6 rounded-xl shadow-md space-y-4">
                <h2 className="text-xl font-bold text-gray-700 border-b pb-2">إدارة البيانات</h2>
                <div className="flex flex-col sm:flex-row gap-4">
                    <button onClick={handleExport} className="flex-1 bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700">
                        تصدير البيانات (CSV)
                    </button>
                    <label className="flex-1 bg-gray-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-600 text-center cursor-pointer">
                        استيراد البيانات (CSV)
                        <input type="file" accept=".csv" onChange={handleImport} className="hidden" />
                    </label>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
                 <h2 className="text-xl font-bold text-gray-700 border-b pb-2">إعادة تعيين</h2>
                <p className="text-sm text-gray-600 my-2">سيؤدي هذا إلى حذف جميع سجلاتك وإعداداتك بشكل دائم.</p>
                <button onClick={resetData} className="w-full bg-red-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700">
                    حذف جميع البيانات
                </button>
            </div>

        </div>
    );
}
