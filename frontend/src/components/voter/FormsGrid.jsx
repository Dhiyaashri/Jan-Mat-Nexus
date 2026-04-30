import React from 'react';
import { DocumentTextIcon } from '@heroicons/react/24/outline';
import { useLanguage } from '../../context/LanguageContext';

const FormsGrid = ({ activeTab, formsList, voterStatus, handleApplyForm }) => {
  const { t } = useLanguage();

  if (activeTab !== 'registration') return null;

  return (
    <section className="animate-fadeIn">
      <h2 className="text-2xl font-bold mb-6 font-sans">{t('forms_center')}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {formsList.map((form) => {
          const isDisabled = form.id === 'form6' && (voterStatus === 'Verified' || voterStatus === 'Verified Voter');
          return (
            <div key={form.id} className={`card border-t-4 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 ${form.status === 'highlight' && (voterStatus === 'Pending' || voterStatus === 'Pending Approval') ? 'border-t-accent bg-orange-50/30 dark:bg-orange-900/10' : 'border-t-primary'} ${isDisabled ? 'opacity-60 grayscale' : ''}`}>
              <div className="flex justify-between items-start mb-4">
                <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-xl text-primary shadow-sm">
                  <DocumentTextIcon className="w-8 h-8" />
                </div>
                {form.status === 'highlight' && (voterStatus === 'Pending' || voterStatus === 'Pending Approval') && (
                  <span className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full font-bold shadow-sm">Recommended</span>
                )}
              </div>
              <h3 className="text-xl font-bold mb-1 font-sans">{form.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 h-10">{form.desc}</p>
              <button 
                onClick={() => handleApplyForm(form)}
                disabled={isDisabled}
                className={`w-full py-2 rounded-lg font-bold transition-colors ${isDisabled ? 'bg-gray-200 text-gray-500 cursor-not-allowed dark:bg-gray-700' : 'bg-primary text-white hover:bg-green-700 shadow-md hover:shadow-lg'}`}
              >
                {isDisabled ? 'Already Registered' : t('apply_now')}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FormsGrid;
