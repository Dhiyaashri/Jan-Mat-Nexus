import React from 'react';
import { GlobeAltIcon, BellIcon, LightBulbIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import { useLanguage } from '../../context/LanguageContext';

const WelcomeWidget = ({ voterStatus, currentUser, formsList, handleApplyForm, setActiveTab }) => {
  const { t } = useLanguage();

  const getStatusColor = () => {
    if (voterStatus === 'Verified' || voterStatus === 'Verified Voter') return 'bg-green-100 text-green-700 border-green-300 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800';
    if (voterStatus === 'Pending' || voterStatus === 'Pending Approval') return 'bg-orange-100 text-orange-700 border-orange-300 dark:bg-orange-900/30 dark:text-orange-400 dark:border-orange-800';
    return 'bg-red-100 text-red-700 border-red-300 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800';
  };

  const name = currentUser ? currentUser.name : 'Voter';
  const isNotRegistered = voterStatus === 'Not Registered';
  const isPending = voterStatus === 'Pending' || voterStatus === 'Pending Approval';

  return (
    <section className="flex flex-col lg:flex-row gap-6">
      {/* Welcome Card */}
      <div className="card flex-1 bg-gradient-to-br from-green-50 to-white dark:from-green-900/20 dark:to-darkCard border-l-4 border-l-primary relative overflow-hidden shadow-lg">
        <div className="absolute top-0 right-0 p-4 flex gap-4">
          <button className="text-gray-500 hover:text-primary transition-colors">
            <GlobeAltIcon className="w-6 h-6" />
          </button>
          <div className="relative">
            <BellIcon className="w-6 h-6 text-gray-500 hover:text-primary transition-colors cursor-pointer" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white dark:border-darkCard"></span>
          </div>
        </div>
        
        <h1 className="text-3xl font-bold mb-2 font-sans">Good Evening, {name} 👋</h1>
        <div className="flex items-center gap-3 mt-4">
          <span className="text-gray-600 dark:text-gray-300 font-medium">{t('voter_status')}:</span>
          <span className={`px-3 py-1 rounded-full text-sm font-bold border ${getStatusColor()}`}>
            {voterStatus}
          </span>
        </div>
      </div>

      {/* Smart Suggestion Engine */}
      <div className="card lg:w-1/3 flex flex-col justify-center border-t-4 border-t-accent bg-orange-50/50 dark:bg-orange-900/10 shadow-lg">
        <div className="flex items-start gap-4">
          <div className="bg-orange-100 dark:bg-orange-900/40 p-3 rounded-full text-accent shadow-sm">
            <LightBulbIcon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-900 dark:text-white">{t('smart_suggestion')}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 mb-4">
              {isNotRegistered 
                ? "Complete your voter registration (Form 6) to participate in the upcoming elections."
                : isPending 
                ? "Your application is pending verification. Track status in Notifications."
                : "Your voter ID is ready! Check out candidate profiles in your constituency."}
            </p>
            <button 
              onClick={() => {
                if (isNotRegistered) handleApplyForm(formsList[0]);
                else {
                  setActiveTab('discovery');
                  setTimeout(() => document.getElementById('candidate-section').scrollIntoView({ behavior: 'smooth' }), 100);
                }
              }}
              className="btn-accent text-sm flex items-center gap-2 shadow-md hover:scale-105 transition-transform"
            >
              {isNotRegistered ? t('apply_now') : t('view_candidates')}
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeWidget;
