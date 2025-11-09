
import React, { useContext, useEffect } from 'react';
import { HashRouter, Routes, Route, NavLink } from 'react-router-dom';
import { TrackerProvider, TrackerContext } from './context/TrackerContext';
import Dashboard from './components/Dashboard';
import History from './components/History';
import Settings from './components/Settings';
import MealPlan from './components/MealPlan';
import TodaysMeals from './components/TodaysMeals';

const HomeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
);

const TodaysMealsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
);


const HistoryIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const MealPlanIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

const SettingsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const navLinkClasses = "flex flex-col items-center justify-center w-full pt-2 pb-1 text-gray-500 hover:text-blue-600 hover:-translate-y-1 transition-all duration-300 ease-in-out";
const activeLinkClasses = "text-blue-600 -translate-y-1";

const AppLayout = () => {
    const { settings } = useContext(TrackerContext);
    
    useEffect(() => {
        const checkReminders = () => {
            if(!settings.walkReminderTime && !settings.waterReminderTime) return;

            const now = new Date();
            const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
            
            if (settings.walkReminderTime === currentTime) {
                alert('🔔 تذكير المشي! \nحان الوقت للمشي لمدة 20-30 دقيقة. هيا نتحرك!');
            }
            if (settings.waterReminderTime === currentTime) {
                alert('💧 تذكير شرب الماء! \nلا تنس أن تشرب الماء للحفاظ على رطوبة جسمك.');
            }
        };

        const intervalId = setInterval(checkReminders, 60000); // Check every minute
        return () => clearInterval(intervalId);
    }, [settings.walkReminderTime, settings.waterReminderTime]);

    return (
        <div className="bg-slate-100 min-h-screen font-sans text-gray-800">
            <div className="container mx-auto max-w-lg p-4 pb-24">
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/todays-meals" element={<TodaysMeals />} />
                    <Route path="/history" element={<History />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="/meal-plan" element={<MealPlan />} />
                </Routes>
            </div>

            <nav className="fixed bottom-0 right-0 left-0 bg-white border-t border-gray-200 shadow-lg max-w-lg mx-auto">
                <div className="flex justify-around">
                    <NavLink to="/" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>
                        <HomeIcon />
                        <span className="text-xs">الرئيسية</span>
                    </NavLink>
                    <NavLink to="/todays-meals" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>
                        <TodaysMealsIcon />
                        <span className="text-xs">وجبات اليوم</span>
                    </NavLink>
                    <NavLink to="/history" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>
                        <HistoryIcon />
                        <span className="text-xs">السجل</span>
                    </NavLink>
                    <NavLink to="/meal-plan" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>
                        <MealPlanIcon />
                        <span className="text-xs">الخطة</span>
                    </NavLink>
                    <NavLink to="/settings" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>
                        <SettingsIcon />
                        <span className="text-xs">الإعدادات</span>
                    </NavLink>
                </div>
            </nav>
        </div>
    );
}

export default function App() {
  return (
    <TrackerProvider>
        <HashRouter>
            <AppLayout />
        </HashRouter>
    </TrackerProvider>
  );
}
