import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { loadAllDatasets } from '../utils/dataUtils';

// Import extracted components
import WelcomeWidget from '../components/voter/WelcomeWidget';
import TimelineStepper from '../components/voter/TimelineStepper';
import FormsGrid from '../components/voter/FormsGrid';
import CandidatePanel from '../components/voter/CandidatePanel';
import ElectionAssistant from '../components/voter/ElectionAssistant';
import FormsWizardModal from '../components/voter/FormsWizardModal';
import FloatingChatbot from '../components/voter/FloatingChatbot';

const formsList = [
  { id: 'form6', title: 'Form 6', desc: 'New Voter Registration', status: 'available' },
  { id: 'form6A', title: 'Form 6A', desc: 'NRI Registration', status: 'available' },
  { id: 'form7', title: 'Form 7', desc: 'Deletion of Name', status: 'available' },
  { id: 'form8', title: 'Form 8', desc: 'Correction of Entries', status: 'highlight' },
  { id: 'formM', title: 'Form M', desc: 'Kashmir Migrant Special', status: 'available' },
  { id: 'form12C', title: 'Form 12C', desc: 'Postal Ballot', status: 'available' },
];

const VoterDashboard = () => {
  const { t } = useLanguage();
  
  // States
  const [voterStatus, setVoterStatus] = useState('Not Registered'); // 'Not Registered', 'Pending Approval', 'Verified Voter'
  const [currentUser, setCurrentUser] = useState(null);
  const [allCandidates, setAllCandidates] = useState([]);
  const [allConstituencies, setAllConstituencies] = useState([]);
  const [boothData, setBoothData] = useState(null);
  
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('registration'); // registration, discovery, election
  const [isChatOpen, setIsChatOpen] = useState(false);
  
  // Modal states
  const [selectedForm, setSelectedForm] = useState(null);
  const [formStep, setFormStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const { voters, candidates, constituencies, booths } = await loadAllDatasets();
      
      setAllCandidates(candidates);
      setAllConstituencies(constituencies);
      
      // MOCK LOGIN SESSION: User 3 (Not Registered)
      const mockVoterId = 'V00003'; 
      const user = voters.find(v => v.voter_id === mockVoterId);
      
      if (user) {
        setCurrentUser(user);
        setVoterStatus(user.status || 'Not Registered');
        
        const b = booths.find(b => b.constituency_id === user.constituency_id);
        if (b) setBoothData(b);

        if (user.status === 'Verified' || user.status === 'Verified Voter') {
          setActiveTab('discovery');
        } else {
          setActiveTab('registration');
        }
      }
    };
    fetchData();
  }, []);

  const filteredCandidates = allCandidates.map(c => {
    const constObj = allConstituencies.find(con => con.constituency_id === c.constituency_id);
    return {
      ...c,
      constituency_name: constObj ? constObj.constituency_name : c.constituency_id,
      verified: c.status === 'Winner' || c.status === 'Active'
    };
  }).filter(c => {
    if (!search) return true;
    const nameMatch = c.name && c.name.toLowerCase().includes(search.toLowerCase());
    const constMatch = c.constituency_name && c.constituency_name.toLowerCase().includes(search.toLowerCase());
    return nameMatch || constMatch;
  });

  const handleApplyForm = (form) => {
    if (voterStatus === 'Verified Voter' && form.id === 'form6') return; // Disable Form 6 if registered
    setSelectedForm(form);
    setFormStep(1);
    setFormSuccess(false);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formStep < 4) {
      setFormStep(formStep + 1);
    } else {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        setFormSuccess(true);
        setVoterStatus('Verified Voter');
      }, 3000);
    }
  };

  const closeModal = () => {
    setSelectedForm(null);
    setFormStep(1);
    setIsProcessing(false);
    setFormSuccess(false);
  };

  return (
    <div className="space-y-8 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* TOP SECTION: Welcome & Status + Notifications + Language */}
      <WelcomeWidget 
        voterStatus={voterStatus} 
        currentUser={currentUser}
        formsList={formsList} 
        handleApplyForm={handleApplyForm} 
        setActiveTab={setActiveTab} 
      />

      {/* MIDDLE SECTION: Life of a Vote Timeline */}
      <TimelineStepper activeTab={activeTab} setActiveTab={setActiveTab} voterStatus={voterStatus} />

      {/* FORMS CENTER */}
      <FormsGrid 
        activeTab={activeTab} 
        formsList={formsList} 
        voterStatus={voterStatus} 
        handleApplyForm={handleApplyForm} 
      />

      {/* LOWER SECTION: Candidate Info Panel */}
      <CandidatePanel 
        activeTab={activeTab} 
        filteredCandidates={filteredCandidates} 
        search={search} 
        setSearch={setSearch} 
      />

      {/* ELECTION DAY ASSISTANT */}
      <ElectionAssistant activeTab={activeTab} boothData={boothData} currentUser={currentUser} />

      {/* MULTI-STEP WIZARD MODAL */}
      <FormsWizardModal 
        selectedForm={selectedForm}
        formStep={formStep}
        isProcessing={isProcessing}
        formSuccess={formSuccess}
        currentUser={currentUser}
        closeModal={closeModal}
        handleFormSubmit={handleFormSubmit}
        setFormStep={setFormStep}
      />

      {/* FLOATING CHATBOT */}
      <FloatingChatbot isChatOpen={isChatOpen} setIsChatOpen={setIsChatOpen} currentUser={currentUser} />

    </div>
  );
};

export default VoterDashboard;
