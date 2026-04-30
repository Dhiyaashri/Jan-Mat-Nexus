import React from 'react';
import { AdjustmentsHorizontalIcon, DocumentTextIcon, UserIcon, IdentificationIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

const TimelineStepper = ({ activeTab, setActiveTab, voterStatus }) => {
  const isVerified = voterStatus === 'Verified' || voterStatus === 'Verified Voter';

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 font-sans">
        <AdjustmentsHorizontalIcon className="w-8 h-8 text-primary" />
        Life of a Vote
      </h2>
      <div className="card overflow-x-auto shadow-md">
        <div className="min-w-[600px] flex items-center justify-between relative px-8 py-4">
          <div className="absolute left-10 right-10 top-1/2 h-1 bg-gray-200 dark:bg-gray-700 -z-10 -translate-y-1/2"></div>
          
          {/* Step 1 */}
          <div 
            className={`flex flex-col items-center gap-2 cursor-pointer transition-all hover:scale-105 bg-white dark:bg-darkCard px-4 ${activeTab === 'registration' ? 'scale-110' : ''}`}
            onClick={() => setActiveTab('registration')}
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold shadow-lg transition-colors duration-300 ${activeTab === 'registration' ? 'bg-primary text-white ring-4 ring-primary/20' : (isVerified ? 'bg-green-500 text-white' : 'bg-green-100 text-primary dark:bg-green-900/30')}`}>
              {isVerified && activeTab !== 'registration' ? <CheckCircleIcon className="w-6 h-6" /> : <DocumentTextIcon className="w-6 h-6" />}
            </div>
            <span className={`text-sm font-semibold transition-colors ${activeTab === 'registration' ? 'text-primary' : 'text-gray-500 dark:text-gray-400'}`}>1. Registration</span>
          </div>

          {/* Step 2 */}
          <div 
            className={`flex flex-col items-center gap-2 cursor-pointer transition-all hover:scale-105 bg-white dark:bg-darkCard px-4 ${activeTab === 'discovery' ? 'scale-110' : ''}`}
            onClick={() => {
              setActiveTab('discovery');
              setTimeout(() => document.getElementById('candidate-section').scrollIntoView({ behavior: 'smooth' }), 100);
            }}
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold shadow-lg transition-colors duration-300 ${activeTab === 'discovery' ? 'bg-primary text-white ring-4 ring-primary/20' : 'bg-gray-200 text-gray-500 dark:bg-gray-700'}`}>
              <UserIcon className="w-6 h-6" />
            </div>
            <span className={`text-sm font-semibold transition-colors ${activeTab === 'discovery' ? 'text-primary' : 'text-gray-500 dark:text-gray-400'}`}>2. Candidate Discovery</span>
          </div>

          {/* Step 3 */}
          <div 
            className={`flex flex-col items-center gap-2 cursor-pointer transition-all hover:scale-105 bg-white dark:bg-darkCard px-4 ${activeTab === 'election' ? 'scale-110' : ''}`}
            onClick={() => {
              setActiveTab('election');
              setTimeout(() => document.getElementById('election-assistant').scrollIntoView({ behavior: 'smooth' }), 100);
            }}
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold shadow-lg transition-colors duration-300 ${activeTab === 'election' ? 'bg-primary text-white ring-4 ring-primary/20' : 'bg-gray-200 text-gray-500 dark:bg-gray-700'}`}>
              <IdentificationIcon className="w-6 h-6" />
            </div>
            <span className={`text-sm font-semibold transition-colors ${activeTab === 'election' ? 'text-primary' : 'text-gray-500 dark:text-gray-400'}`}>3. Election Day</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineStepper;
