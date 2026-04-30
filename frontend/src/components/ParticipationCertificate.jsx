import React, { useRef } from 'react';
import { CheckBadgeIcon, ArrowDownTrayIcon } from '@heroicons/react/24/solid';

const ParticipationCertificate = ({ candidateName, constituency, date }) => {
  const certificateRef = useRef(null);

  const handleDownload = () => {
    // In a real app, you might use html2canvas + jsPDF here.
    // For this prototype, we'll trigger the browser print dialog scoped to the certificate
    window.print();
  };

  return (
    <div className="space-y-4 w-full">
      <div 
        ref={certificateRef}
        className="relative bg-white text-gray-900 border-8 border-double border-primary/20 rounded-xl p-8 md:p-12 shadow-2xl overflow-hidden print-area"
        id="certificate-print-area"
      >
        {/* Background Patterns */}
        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl -ml-32 -mb-32"></div>

        <div className="relative z-10 flex flex-col items-center text-center space-y-6">
            <div className="flex items-center gap-4">
                <img src="/eci_logo.png" alt="ECI Logo" className="w-16 h-16 opacity-80" onError={(e) => { e.target.style.display = 'none' }} />
                <h1 className="text-3xl md:text-4xl font-serif font-bold text-primary tracking-wide">Election Commission of India</h1>
            </div>
            
            <div className="w-32 h-1 bg-gradient-to-r from-orange-500 via-white to-green-600 rounded-full"></div>

            <div className="space-y-2">
                <p className="text-gray-500 tracking-widest uppercase text-sm font-semibold">Certificate of Participation</p>
                <h2 className="text-2xl font-medium text-gray-800">Official Candidate Declaration</h2>
            </div>

            <p className="text-gray-600 max-w-lg leading-relaxed text-lg">
                This is to certify that
            </p>
            
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 italic font-serif my-4">
                {candidateName || "Candidate Name"}
            </h3>

            <p className="text-gray-600 max-w-lg leading-relaxed text-lg">
                has successfully registered and submitted their manifesto for the upcoming elections in the constituency of
            </p>

            <h4 className="text-2xl font-bold text-accent">
                {constituency || "Constituency Name"}
            </h4>

            <div className="mt-8 flex justify-between w-full items-end pt-8 border-t border-gray-200">
                <div className="text-left">
                    <p className="text-sm text-gray-500 mb-1">Date of Issuance</p>
                    <p className="font-bold">{date || new Date().toLocaleDateString()}</p>
                </div>
                
                <div className="flex flex-col items-center">
                    <CheckBadgeIcon className="w-12 h-12 text-green-500 mb-2" />
                    <p className="text-sm font-bold text-green-700 uppercase tracking-widest">Verified</p>
                </div>

                <div className="text-right">
                    <p className="text-sm text-gray-500 mb-1">Digital Signature</p>
                    <div className="font-signature text-2xl text-gray-800 border-b border-gray-300 px-4 inline-block">Chief Electoral Officer</div>
                </div>
            </div>
        </div>
      </div>

      <button 
        onClick={handleDownload}
        className="w-full flex items-center justify-center gap-2 bg-gray-900 hover:bg-black text-white py-3 px-6 rounded-lg font-medium transition-colors"
      >
        <ArrowDownTrayIcon className="w-5 h-5" />
        Download Certificate (PDF)
      </button>

      {/* Print styles needed for the window.print() approach to work reasonably well */}
      <style>{`
        @media print {
            body * {
                visibility: hidden;
            }
            #certificate-print-area, #certificate-print-area * {
                visibility: visible;
            }
            #certificate-print-area {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                box-shadow: none;
                border: none;
            }
        }
      `}</style>
    </div>
  );
};

export default ParticipationCertificate;
