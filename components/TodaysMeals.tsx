import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { TrackerContext } from '../context/TrackerContext';
import { mealPlanData, dayMap } from './mealPlanData';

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


export default function TodaysMeals() {
    const { completedMeals, toggleMealCompletion } = useContext(TrackerContext);
    
    const today = new Date();
    const todayName = dayMap[today.getDay()];
    const todaysPlan = mealPlanData.find(plan => plan.day === todayName);

    if (!todaysPlan) {
        return (
             <div className="text-center p-8 bg-white rounded-xl shadow-md">
                <h1 className="text-2xl font-bold text-gray-800 mb-4">خطأ</h1>
                <p className="text-gray-600">لم يتم العثور على خطة وجبات لليوم.</p>
            </div>
        );
    }

    const { day, emoji, meals, special } = todaysPlan;

    return (
        <div className="space-y-6">
            <div className="text-center relative">
                 <Link to="/" className="absolute left-0 top-1/2 -translate-y-1/2 text-blue-600 hover:text-blue-800 p-2 rounded-full" aria-label="العودة للرئيسية">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </Link>
                <h1 className="text-3xl font-bold text-gray-800">وجبات اليوم</h1>
                 <p className="text-gray-500 mt-1">{today.toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
            
            <div className="bg-white p-5 rounded-xl shadow-md space-y-3">
                <h2 className="text-xl font-bold text-gray-800 flex items-center">
                    <span className="text-2xl me-3">{emoji}</span>
                    {day}
                    {special && <span className="text-sm font-normal bg-green-100 text-green-700 px-2 py-1 rounded-full ms-3">{special}</span>}
                </h2>
                <div className="border-t pt-3 space-y-2 text-gray-600">
                    {Object.entries(meals).map(([mealType, description]) => {
                        const mealId = `${day}-${mealType}`;
                        const isCompleted = !!completedMeals[mealId];
                        return (
                            <div key={mealType} onClick={() => toggleMealCompletion(mealId)} className="flex items-center gap-3 cursor-pointer p-1 rounded-md hover:bg-gray-50 transition-colors">
                                <CheckboxIcon checked={isCompleted} />
                                <div>
                                    <h3 className="font-semibold text-blue-600">{mealType}:</h3>
                                    <p className={`text-sm transition-all ${isCompleted ? 'line-through text-gray-400' : ''}`}>{description}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}