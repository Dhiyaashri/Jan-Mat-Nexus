import React, { useState } from 'react';
import { CheckBadgeIcon, ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/solid';

const CandidateCard = ({ candidate }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="card overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group relative">
      {/* Indian Flag Accent Border */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-white to-green-600"></div>
      
      <div className="flex items-start gap-4">
        {/* Profile Image Mock */}
        <div className="w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-700 flex-shrink-0 overflow-hidden border-2 border-white dark:border-gray-800 shadow-sm relative">
            {candidate.image ? (
                <img src={candidate.image} alt={candidate.name} className="w-full h-full object-cover" />
            ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold text-xl">
                    {candidate.name.charAt(0)}
                </div>
            )}
        </div>

        <div className="flex-grow">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="text-lg font-bold flex items-center gap-1">
                {candidate.name}
                {candidate.verified && (
                  <CheckBadgeIcon className="w-5 h-5 text-green-500" title="Verified Candidate" />
                )}
              </h4>
              <span className="text-sm text-gray-500 dark:text-gray-400">{candidate.party}</span>
            </div>
            <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">
              {candidate.constituency || "General"}
            </span>
          </div>
        </div>
      </div>

      <button 
        onClick={() => setExpanded(!expanded)}
        className="mt-4 w-full flex items-center justify-center text-sm text-gray-500 hover:text-primary transition-colors"
      >
        {expanded ? (
            <>View Less <ChevronUpIcon className="w-4 h-4 ml-1" /></>
        ) : (
            <>View Details <ChevronDownIcon className="w-4 h-4 ml-1" /></>
        )}
      </button>

      {expanded && (
        <div className="mt-4 pt-4 border-t dark:border-gray-700 grid grid-cols-2 gap-4 text-sm animate-fade-in">
          <div>
            <span className="block text-gray-500 text-xs uppercase tracking-wider mb-1">Education</span>
            <span className="font-medium text-gray-800 dark:text-gray-200">{candidate.education || 'N/A'}</span>
          </div>
          <div>
            <span className="block text-gray-500 text-xs uppercase tracking-wider mb-1">Total Assets</span>
            <span className="font-medium text-gray-800 dark:text-gray-200">{candidate.assets || 'Undisclosed'}</span>
          </div>
          <div className="col-span-2">
             <span className="block text-gray-500 text-xs uppercase tracking-wider mb-1">Criminal Records</span>
             <span className={`font-medium ${candidate.criminal_records > 0 ? 'text-red-500' : 'text-green-500'}`}>
                {candidate.criminal_records > 0 ? `${candidate.criminal_records} Cases Pending` : 'Clean Record'}
             </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default CandidateCard;
