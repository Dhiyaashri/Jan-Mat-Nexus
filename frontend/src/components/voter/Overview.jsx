import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { LightBulbIcon, BellIcon, UserIcon } from '@heroicons/react/24/outline';

const Overview = ({ user, voterStatus, setActiveView }) => {
  const { t } = useLanguage();

  const handleSuggestionClick = () => {
    if (voterStatus === 'pending') {
      setActiveView('registration');
    } else {
      setActiveView('discovery');
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Welcome Section */}
      <div className="card md:col-span-2 flex flex-col justify-center bg-gradient-to-br from-green-50 to-white dark:from-green-900/20 dark:to-darkCard border-l-4 border-l-primary">
        <h1 className="text-3xl font-bold mb-2">Welcome, {user?.name}!</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          {t('voter_status')}: <span className={`font-semibold ${voterStatus === 'registered' ? 'text-green-600' : 'text-orange-500'}`}>
            {t(voterStatus)}
          </span>
        </p>
        
        {/* Smart Box */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 mt-4 flex items-start gap-4">
          <div className="bg-orange-100 dark:bg-orange-900/30 p-2 rounded-full text-accent mt-1">
            <LightBulbIcon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg">{t('what_to_do')}</h3>
            <p className="text-gray-600 dark:text-gray-300 mt-1 mb-3">
              {voterStatus === 'pending' ? t('complete_form') : t('view_candidates_suggestion')}
            </p>
            <button onClick={handleSuggestionClick} className="btn-accent text-sm">
              {voterStatus === 'pending' ? 'Go to Registration' : 'View Candidates'}
            </button>
          </div>
        </div>
      </div>

      {/* Notifications Panel */}
      <div className="card bg-gray-50 dark:bg-gray-800/50">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2 border-b pb-2 dark:border-gray-700">
          <BellIcon className="w-5 h-5 text-primary" />
          {t('notifications')}
        </h3>
        <div className="space-y-4">
          <div className="p-3 bg-white dark:bg-gray-800 rounded shadow-sm border-l-2 border-l-orange-500">
            <p className="text-sm font-medium">Form 6 deadline approaching!</p>
            <p className="text-xs text-gray-500 mt-1">Submit your voter registration before the end of the month.</p>
          </div>
          <div className="p-3 bg-white dark:bg-gray-800 rounded shadow-sm border-l-2 border-l-primary">
            <p className="text-sm font-medium">Polling Booth Updated</p>
            <p className="text-xs text-gray-500 mt-1">Your assigned booth is GHSS, Chennai South.</p>
          </div>
          <div className="p-3 bg-white dark:bg-gray-800 rounded shadow-sm border-l-2 border-l-blue-500">
            <p className="text-sm font-medium">Election Date Announced</p>
            <p className="text-xs text-gray-500 mt-1">Phase 1 voting starts on May 15th, 2026.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
