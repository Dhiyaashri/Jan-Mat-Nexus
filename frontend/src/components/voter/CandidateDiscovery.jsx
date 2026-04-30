import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { MapPinIcon, CheckCircleIcon, BuildingLibraryIcon, BriefcaseIcon, ShieldExclamationIcon, ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

const CandidateCard = ({ candidate }) => {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="card hover:shadow-xl transition-shadow border-t-4 border-t-primary relative overflow-hidden">
      {candidate.verified && (
        <div className="absolute top-4 right-4 text-green-500 bg-green-50 p-1 rounded-full dark:bg-green-900/30" title="Verified by ECI">
          <CheckCircleIcon className="w-6 h-6" />
        </div>
      )}
      <div className="flex items-center gap-4 mb-4">
        <div className="w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center text-xl font-bold text-gray-500 dark:text-gray-300">
          {candidate.name.charAt(0)}
        </div>
        <div>
          <h3 className="text-xl font-bold">{candidate.name}</h3>
          <p className="text-sm font-medium text-accent">{candidate.party}</p>
        </div>
      </div>
      
      <div className="space-y-3 mt-4">
        <div className="flex items-center gap-3 text-sm">
          <MapPinIcon className="w-5 h-5 text-gray-400" />
          <span>{candidate.constituency}</span>
        </div>
      </div>

      <div className={`overflow-hidden transition-all duration-300 ${expanded ? 'max-h-48 mt-4 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="pt-4 border-t dark:border-gray-700 space-y-3">
          <div className="flex items-center gap-3 text-sm">
            <BuildingLibraryIcon className="w-5 h-5 text-gray-400" />
            <span>{t('education')}: {candidate.education}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <BriefcaseIcon className="w-5 h-5 text-gray-400" />
            <span>{t('assets')}: {candidate.assets}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <ShieldExclamationIcon className={`w-5 h-5 ${candidate.criminal_records > 0 ? 'text-red-500' : 'text-green-500'}`} />
            <span>{t('criminal_records')}: {candidate.criminal_records}</span>
          </div>
        </div>
      </div>

      <button 
        onClick={() => setExpanded(!expanded)} 
        className="w-full mt-4 flex items-center justify-center gap-1 text-sm text-primary font-medium hover:text-green-700 transition-colors pt-2 border-t dark:border-gray-700"
      >
        {expanded ? (
          <><ChevronUpIcon className="w-4 h-4" /> {t('collapse_details')}</>
        ) : (
          <><ChevronDownIcon className="w-4 h-4" /> {t('expand_details')}</>
        )}
      </button>
    </div>
  );
};

const CandidateDiscovery = () => {
  const { t } = useLanguage();
  const [candidates, setCandidates] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('http://localhost:8080/candidates/')
      .then(res => res.json())
      .then(data => setCandidates(data));
  }, []);

  const filteredCandidates = candidates.filter(c => 
    c.constituency.toLowerCase().includes(search.toLowerCase()) || 
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.party.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold">{t('candidate_discovery')}</h2>
        <div className="relative w-full md:w-64">
          <input 
            type="text" 
            placeholder={t('search_constituency')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10"
          />
          <MapPinIcon className="w-5 h-5 absolute left-3 top-2.5 text-gray-400" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCandidates.map(candidate => (
          <CandidateCard key={candidate.id} candidate={candidate} />
        ))}
        {filteredCandidates.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-500">
            No candidates found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
};

export default CandidateDiscovery;
