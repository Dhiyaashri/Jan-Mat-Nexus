import React from 'react';
import { IdentificationIcon, MapPinIcon } from '@heroicons/react/24/outline';

const ElectionAssistant = ({ activeTab, boothData, currentUser }) => {
  if (activeTab !== 'election') return null;

  const name = currentUser ? currentUser.name : 'Voter';
  const epic = currentUser ? currentUser.epic_number : 'TN/XX/XXX/XXXXXX';
  const boothNo = boothData ? boothData.booth_number : '---';
  const queueTime = boothData ? parseInt(boothData.queue_time_minutes) : 0;
  const location = boothData ? boothData.location : 'Polling Station';
  const directions = boothData ? boothData.directions : 'Check local guidelines for directions.';

  const isBestTime = queueTime < 10;

  return (
    <section id="election-assistant" className="animate-fadeIn block">
      <h2 className="text-2xl font-bold mb-6 font-sans">Election Day Assistant</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Digital Slip */}
        <div className="card lg:col-span-1 bg-gradient-to-br from-primary to-green-800 text-white shadow-xl relative overflow-hidden transition-transform hover:scale-[1.02]">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-black/10 rounded-full blur-2xl"></div>
          
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6 border-b border-white/20 pb-4">
              <div>
                <h3 className="font-bold text-lg opacity-90">Digital Voter Slip</h3>
                <p className="text-xs opacity-75">Election 2026</p>
              </div>
              <IdentificationIcon className="w-8 h-8 opacity-90" />
            </div>
            
            <div className="space-y-4 mb-8">
              <div>
                <p className="text-xs opacity-75 uppercase tracking-wider">Name</p>
                <p className="font-bold text-lg">{name}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs opacity-75 uppercase tracking-wider">Booth No</p>
                  <p className="font-bold text-lg">{boothNo}</p>
                </div>
                <div>
                  <p className="text-xs opacity-75 uppercase tracking-wider">Serial No</p>
                  <p className="font-bold text-lg">---</p>
                </div>
              </div>
              <div>
                <p className="text-xs opacity-75 uppercase tracking-wider">EPIC Number</p>
                <p className="font-mono font-bold tracking-widest text-lg bg-white/10 px-2 py-1 rounded inline-block mt-1 border border-white/20">{epic}</p>
              </div>
            </div>
            
            <button className="w-full bg-white text-primary py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors shadow-lg flex items-center justify-center gap-2">
              Download PDF
            </button>
          </div>
        </div>

        {/* Info Cards & Map */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Queue Wait Time */}
            <div className="card flex items-center gap-4 bg-orange-50/50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-800/30 shadow-md">
              <div className="w-16 h-16 rounded-full bg-orange-100 dark:bg-orange-900/50 flex flex-col items-center justify-center text-accent shadow-inner">
                <span className="text-2xl font-bold font-sans">{queueTime}</span>
                <span className="text-xs font-semibold">min</span>
              </div>
              <div>
                <h4 className="font-bold text-lg">Live Queue Status</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {isBestTime ? <span className="text-green-600 font-bold dark:text-green-400">Best time to vote now!</span> : `Estimated wait time at Booth ${boothNo}.`}
                </p>
              </div>
            </div>

            {/* Booth Details */}
            <div className="card flex items-center gap-4 bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800/30 shadow-md">
              <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-inner">
                <MapPinIcon className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-bold text-lg">{location}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">Accessibility ramp available.</p>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="card p-0 overflow-hidden h-48 relative bg-gray-200 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 flex flex-col items-center justify-center group shadow-md cursor-pointer">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="text-center relative z-10 group-hover:scale-105 transition-transform duration-300">
              <MapPinIcon className="w-12 h-12 text-primary mx-auto mb-2 drop-shadow-lg" />
              <span className="font-bold text-gray-700 dark:text-gray-200 bg-white/90 dark:bg-darkCard/90 px-6 py-2 rounded-full shadow-lg backdrop-blur-sm border border-gray-200 dark:border-gray-600">Interactive Map View</span>
            </div>
            <div className="relative z-10 mt-4 bg-white/90 dark:bg-dark/90 px-4 py-2 rounded shadow-sm border border-gray-200 dark:border-gray-600 text-sm font-medium">
              <span className="text-primary font-bold">Directions:</span> {directions}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ElectionAssistant;
