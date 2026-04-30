import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';
import { ShieldCheckIcon, PresentationChartBarIcon, VideoCameraIcon, ArrowUpTrayIcon } from '@heroicons/react/24/outline';
import ReelsFeed from '../components/ReelsFeed';
import ParticipationCertificate from '../components/ParticipationCertificate';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const CandidateDashboard = () => {
  const { t } = useLanguage();
  const [manifestoText, setManifestoText] = useState('');
  const [complianceResult, setComplianceResult] = useState(null);
  
  // New States
  const [analyticsData, setAnalyticsData] = useState(null);
  const [videos, setVideos] = useState([]);
  const [showCertificate, setShowCertificate] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  // Mock Candidate Info
  const candidateInfo = {
      name: "Anitha Reddy",
      constituency: "Chennai South",
      party: "Green Party"
  };

  useEffect(() => {
      // Fetch Analytics Data
      fetch(`http://localhost:8080/api/dashboard/constituency/${candidateInfo.constituency}`)
          .then(res => res.json())
          .then(data => setAnalyticsData(data))
          .catch(err => console.error("Failed to fetch analytics", err));
  }, []);

  const barData = {
    labels: ['18-25', '26-40', '41-60', '60+'],
    datasets: [
      {
        label: 'Voter Age Demographics',
        data: analyticsData ? analyticsData.age_distribution : [0, 0, 0, 0],
        backgroundColor: '#16a34a',
      },
    ],
  };

  const pieData = {
    labels: analyticsData ? Object.keys(analyticsData.occupation_split) : [],
    datasets: [
      {
        data: analyticsData ? Object.values(analyticsData.occupation_split) : [],
        backgroundColor: ['#16a34a', '#f97316', '#3b82f6', '#94a3b8'],
      },
    ],
  };

  const checkCompliance = () => {
    // Mock NLP check
    const text = manifestoText.toLowerCase();
    let issues = [];
    
    if (text.includes("religion") || text.includes("caste") || text.includes("hate")) {
        issues.push("Hate speech or religious targeting detected.");
    }
    if (text.includes("free money") || text.includes("guaranteed job")) {
        issues.push("Misleading claims detected.");
    }

    if (issues.length > 0) {
      setComplianceResult({ 
          status: 'failed', 
          message: 'Violations detected: ' + issues.join(" "),
          suggestion: "Please remove prohibited keywords and ensure ECI compliance."
      });
    } else if (text.length < 10) {
      setComplianceResult(null);
    } else {
      setComplianceResult({ 
          status: 'passed', 
          message: 'Content meets ECI guidelines.',
          label: '⚠️ "Add AI-generated disclaimer if applicable"'
      });
    }
  };

  const handleVideoUpload = () => {
      setIsUploading(true);
      // Simulate upload delay
      setTimeout(() => {
          const newVideo = {
              id: Date.now(),
              candidateName: candidateInfo.name,
              caption: manifestoText || "My Vision for " + candidateInfo.constituency,
              translatedCaption: "என் தொகுதிக்கு என் பார்வை", // Mock translation
              views: 0,
              thumbnailUrl: null // Uses gradient fallback
          };
          
          setVideos([newVideo, ...videos]);
          setIsUploading(false);
          setShowCertificate(true); // Show certificate after first upload
          setManifestoText('');
          setComplianceResult(null);
      }, 1500);
  };

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <PresentationChartBarIcon className="w-8 h-8 text-primary" />
        {t('candidate_dashboard')}
      </h2>

      {/* OVERVIEW STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="card bg-gradient-to-br from-green-500 to-green-700 text-white border-none p-4 shadow-lg shadow-green-500/20 hover:scale-105 transition-transform">
              <h4 className="text-sm font-medium opacity-80">Total Views</h4>
              <p className="text-3xl font-bold mt-1">{(videos.length * 1240).toLocaleString()}</p>
          </div>
          <div className="card bg-gradient-to-br from-orange-400 to-orange-600 text-white border-none p-4 shadow-lg shadow-orange-500/20 hover:scale-105 transition-transform">
              <h4 className="text-sm font-medium opacity-80">Engagement Rate</h4>
              <p className="text-3xl font-bold mt-1">{videos.length > 0 ? '14.2%' : '0%'}</p>
          </div>
          <div className="card bg-gradient-to-br from-blue-500 to-blue-700 text-white border-none p-4 shadow-lg shadow-blue-500/20 hover:scale-105 transition-transform">
              <h4 className="text-sm font-medium opacity-80">Videos Uploaded</h4>
              <p className="text-3xl font-bold mt-1">{videos.length}</p>
          </div>
          <div className="card bg-gradient-to-br from-purple-500 to-purple-700 text-white border-none p-4 shadow-lg shadow-purple-500/20 hover:scale-105 transition-transform">
              <h4 className="text-sm font-medium opacity-80">Compliance Score</h4>
              <p className="text-3xl font-bold mt-1">98/100</p>
          </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Analytics & Certificate */}
        <div className="lg:col-span-2 space-y-8">
            <div className="card space-y-8">
            <h3 className="text-xl font-bold border-b pb-2 dark:border-gray-700">Demographic Analytics ({candidateInfo.constituency})</h3>
            
            {analyticsData ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <h4 className="text-sm font-semibold text-gray-500 mb-4">Age Distribution</h4>
                        <div className="h-64">
                        <Bar data={barData} options={{ maintainAspectRatio: false }} />
                        </div>
                    </div>
                    <div>
                        <h4 className="text-sm font-semibold text-gray-500 mb-4">Occupation Distribution</h4>
                        <div className="h-64 flex justify-center">
                        <Pie data={pieData} options={{ maintainAspectRatio: false }} />
                        </div>
                    </div>
                </div>
            ) : (
                <div className="h-64 flex items-center justify-center text-gray-500 animate-pulse">
                    Loading analytics data...
                </div>
            )}
            
            <div className="bg-yellow-50 dark:bg-yellow-900/30 p-3 rounded-lg text-sm text-yellow-800 dark:text-yellow-400">
                <strong>STRICT RULE:</strong> Analytics show only socio-economic data. Religion and caste data are disabled for compliance.
            </div>
            </div>

            {showCertificate && (
                 <div className="animate-fade-in-up">
                     <ParticipationCertificate 
                        candidateName={candidateInfo.name} 
                        constituency={candidateInfo.constituency} 
                     />
                 </div>
            )}
        </div>

        {/* Right Column: Compliance Guard, Shorts Upload & Feed */}
        <div className="space-y-8">
          
          <div className="card">
            <h3 className="text-xl font-bold border-b pb-2 dark:border-gray-700 flex items-center gap-2">
              <ShieldCheckIcon className="w-6 h-6 text-primary" />
              AI Compliance Guard
            </h3>
            <div className="mt-4">
              <label className="block text-sm font-medium mb-2">Draft Campaign Speech / Text</label>
              <textarea
                className="input-field h-32 resize-none text-sm"
                placeholder="Enter text to verify against ECI guidelines..."
                value={manifestoText}
                onChange={(e) => setManifestoText(e.target.value)}
              ></textarea>
              <button onClick={checkCompliance} className="btn-primary mt-4 w-full text-sm py-2">Check Compliance</button>
              
              {complianceResult && (
                <div className={`mt-4 p-3 rounded-lg text-sm ${complianceResult.status === 'passed' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                  <strong>{complianceResult.status === 'passed' ? '✅ Approved' : '❌ Flagged'}</strong>
                  <p className="mt-1">{complianceResult.message}</p>
                  {complianceResult.suggestion && <p className="mt-2 font-medium">{complianceResult.suggestion}</p>}
                  {complianceResult.label && <p className="mt-2 font-bold text-yellow-600">{complianceResult.label}</p>}
                </div>
              )}
            </div>
          </div>

          <div className="card">
            <h3 className="text-xl font-bold border-b pb-2 dark:border-gray-700 flex items-center gap-2">
              <VideoCameraIcon className="w-6 h-6 text-primary" />
              Upload Manifesto Shorts
            </h3>
            <div 
                onClick={!isUploading ? handleVideoUpload : undefined}
                className={`mt-6 flex justify-center items-center h-32 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <div className="text-center">
                {isUploading ? (
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                ) : (
                    <ArrowUpTrayIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                )}
                <span className="text-sm text-gray-500 font-medium">{isUploading ? 'Uploading & Translating...' : 'Click to upload video (Max 60s)'}</span>
                {!isUploading && <p className="text-xs text-gray-400 mt-1">Supports auto-translate & AI labelling</p>}
              </div>
            </div>
          </div>

          {videos.length > 0 && (
              <div className="animate-fade-in-up">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <VideoCameraIcon className="w-5 h-5 text-primary" />
                    Your Reels
                  </h3>
                  <ReelsFeed videos={videos} />
              </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default CandidateDashboard;
