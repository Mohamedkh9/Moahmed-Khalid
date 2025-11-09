
import React, { useState, useContext, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { TrackerContext } from '../context/TrackerContext';
import { mealPlanData, dayMap } from './mealPlanData';

const StatCard: React.FC<{ title: string; value: string; unit: string; color: string }> = ({ title, value, unit, color }) => (
    <div className="bg-white p-4 rounded-xl shadow-md flex-1 text-center">
        <h3 className="text-sm text-gray-500">{title}</h3>
        <p className={`text-3xl font-bold ${color}`}>
            {value}
            <span className="text-lg text-gray-600 font-medium ms-1">{unit}</span>
        </p>
    </div>
);

const getTodayDateString = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const EntryForm = () => {
    const { addEntry } = useContext(TrackerContext);
    const [date, setDate] = useState(getTodayDateString());
    const [weight, setWeight] = useState('');
    const [water, setWater] = useState('');
    const [walk, setWalk] = useState('');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!weight) {
            alert('الرجاء إدخال وزنك.');
            return;
        }

        const confirmationMessage = `هل أنت متأكد من حفظ الإدخال التالي؟\n\n- التاريخ: ${date}\n- الوزن: ${weight} كجم\n- الماء: ${water || '0'} لتر\n- المشي: ${walk || '0'} دقيقة`;

        if (window.confirm(confirmationMessage)) {
            const message = addEntry({
                date,
                weight: parseFloat(weight),
                waterLiters: parseFloat(water || '0'),
                walkMinutes: parseInt(walk || '0'),
            });
    
            alert(message);
    
            setWeight('');
            setWater('');
            setWalk('');
            setDate(getTodayDateString());
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-md mt-6">
            <h2 className="text-xl font-bold mb-4 text-center text-gray-700">إضافة سجل جديد</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="date" className="block text-sm font-medium text-gray-600 mb-1">التاريخ</label>
                        <input
                            type="date"
                            id="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="weight" className="block text-sm font-medium text-gray-600 mb-1">الوزن (كجم)</label>
                        <input
                            type="number"
                            id="weight"
                            step="0.1"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                            placeholder="75.5"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="water" className="block text-sm font-medium text-gray-600 mb-1">الماء (لتر)</label>
                        <input
                            type="number"
                            id="water"
                            step="0.1"
                            value={water}
                            onChange={(e) => setWater(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                            placeholder="2.5"
                        />
                    </div>
                    <div>
                        <label htmlFor="walk" className="block text-sm font-medium text-gray-600 mb-1">مشي (دقائق)</label>
                        <input
                            type="number"
                            id="walk"
                            value={walk}
                            onChange={(e) => setWalk(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                            placeholder="30"
                        />
                    </div>
                </div>
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition duration-300"
                >
                    حفظ
                </button>
            </form>
        </div>
    );
};

const CheckboxIcon: React.FC<{ checked: boolean }> = ({ checked }) => {
    if (checked) {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        );
    }
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    );
};

const TodaysMealsCard = () => {
    const { completedMeals, toggleMealCompletion } = useContext(TrackerContext);
    
    const todayName = dayMap[new Date().getDay()];
    const todaysPlan = mealPlanData.find(plan => plan.day === todayName);

    if (!todaysPlan) {
        return null; // Don't render if no plan is found
    }

    const { day, emoji, meals, special } = todaysPlan;

    return (
        <div className="bg-white p-6 rounded-xl shadow-md mt-6">
            <h2 className="text-xl font-bold mb-4 text-center text-gray-700">🍽️ وجبات اليوم</h2>
            <div className="space-y-3">
                 <h3 className="text-lg font-bold text-gray-800 flex items-center justify-center">
                    <span className="text-xl me-3">{emoji}</span>
                    {day}
                    {special && <span className="text-sm font-normal bg-green-100 text-green-700 px-2 py-1 rounded-full ms-3">{special}</span>}
                </h3>
                <div className="border-t pt-3 space-y-2 text-gray-600">
                    {Object.entries(meals).map(([mealType, description]) => {
                        const mealId = `${day}-${mealType}`;
                        const isCompleted = !!completedMeals[mealId];
                        return (
                            <div key={mealType} onClick={() => toggleMealCompletion(mealId)} className="flex items-center gap-3 cursor-pointer p-1 rounded-md hover:bg-gray-50 transition-colors">
                                <CheckboxIcon checked={isCompleted} />
                                <div>
                                    <h4 className="font-semibold text-blue-600">{mealType}:</h4>
                                    <p className={`text-sm transition-all ${isCompleted ? 'line-through text-gray-400' : ''}`}>{description}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};


export default function Dashboard() {
    const { stats, settings, isInitialSetup } = useContext(TrackerContext);

    if (isInitialSetup) {
        return (
            <div className="text-center p-8 bg-white rounded-xl shadow-md">
                <h1 className="text-2xl font-bold text-gray-800 mb-4">أهلاً بك في متتبع الوزن!</h1>
                <p className="text-gray-600 mb-6">يبدو أن هذه هي المرة الأولى لك. يرجى الذهاب إلى صفحة <b>الإعدادات</b> لوضع وزن البداية والوزن المستهدف للبدء.</p>
                <p className="text-gray-600">سيتم تحديد وزن البداية وتاريخ البدء تلقائيًا مع أول إدخال لك إذا لم تحددهما.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-center text-gray-800">لوحة التحكم</h1>
            
            <div className="grid grid-cols-2 gap-4">
                <StatCard title="الوزن الحالي" value={stats.currentWeight.toFixed(1)} unit="كجم" color="text-blue-600" />
                <StatCard title="الوزن الهدف" value={settings.goalWeight.toFixed(1)} unit="كجم" color="text-green-600" />
            </div>

            <div className="bg-white p-4 rounded-xl shadow-md">
                <h3 className="text-sm text-gray-500 text-center">التغير منذ البداية</h3>
                <p className={`text-3xl font-bold text-center ${stats.weightChange > 0 ? 'text-red-500' : 'text-green-500'}`}>
                    {stats.weightChange.toFixed(1)}
                    <span className="text-lg text-gray-600 font-medium ms-1">كجم</span>
                </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <StatCard title="متوسط النقص الأسبوعي" value={stats.averageWeeklyLoss.toFixed(2)} unit="كجم" color="text-indigo-600" />
                <StatCard title="الوزن المتوقع بعد 4 أسابيع" value={stats.fourWeekProjection.toFixed(1)} unit="كجم" color="text-purple-600" />
            </div>

            <EntryForm />
            <TodaysMealsCard />
        </div>
    );
}
