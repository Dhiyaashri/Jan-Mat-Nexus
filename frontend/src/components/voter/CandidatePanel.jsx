import React from 'react';
import { MapPinIcon, BuildingLibraryIcon, BriefcaseIcon, ShieldExclamationIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

const CandidatePanel = ({ activeTab, filteredCandidates, search, setSearch }) => {
  return (
    <section id="candidate-section" className={activeTab === 'discovery' ? 'animate-fadeIn block' : 'hidden'}>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold font-sans">Candidate Information</h2>
        <div className="relative w-full md:w-72">
          <input 
            type="text" 
            placeholder="Search by constituency or name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10 shadow-sm transition-shadow focus:shadow-md"
          />
          <MapPinIcon className="w-5 h-5 absolute left-3 top-2.5 text-gray-400" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCandidates.map(candidate => (
          <div key={candidate.id} className="card hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-700 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            {candidate.verified && (
              <div className="absolute top-4 right-4 text-green-500 bg-green-50 p-1.5 rounded-full dark:bg-green-900/30 shadow-sm" title="Verified by ECI">
                <CheckCircleIcon className="w-5 h-5" />
              </div>
            )}
            <div className="flex items-center gap-4 mb-5">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-600 dark:to-gray-700 flex items-center justify-center text-2xl font-bold text-gray-600 dark:text-gray-200 shadow-inner">
                {candidate.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-xl font-bold font-sans">{candidate.name}</h3>
                <p className="text-sm font-semibold text-accent">{candidate.party}</p>
              </div>
            </div>
            
            <div className="space-y-3 mt-6 bg-gray-50 dark:bg-dark p-4 rounded-xl border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3 text-sm">
                <MapPinIcon className="w-5 h-5 text-gray-400" />
                <span className="font-medium text-gray-700 dark:text-gray-300">{candidate.constituency}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <BuildingLibraryIcon className="w-5 h-5 text-gray-400" />
                <span className="text-gray-600 dark:text-gray-400">Edu: <span className="font-medium text-gray-700 dark:text-gray-300">{candidate.education}</span></span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <BriefcaseIcon className="w-5 h-5 text-gray-400" />
                <span className="text-gray-600 dark:text-gray-400">Assets: <span className="font-medium text-gray-700 dark:text-gray-300">{candidate.assets}</span></span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <ShieldExclamationIcon className={`w-5 h-5 ${candidate.criminal_records > 0 ? 'text-red-500' : 'text-green-500'}`} />
                <span className="text-gray-600 dark:text-gray-400">Criminal Records: <span className={`font-bold ${candidate.criminal_records > 0 ? 'text-red-500' : 'text-green-500'}`}>{candidate.criminal_records}</span></span>
              </div>
            </div>
          </div>
        ))}
        {filteredCandidates.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-500 bg-gray-50 dark:bg-darkCard rounded-xl border border-dashed border-gray-300 dark:border-gray-600">
            No candidates found matching your criteria.
          </div>
        )}
      </div>
    </section>
  );
};

export default CandidatePanel;
