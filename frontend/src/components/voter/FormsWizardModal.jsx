import React from 'react';
import { XMarkIcon, CheckCircleIcon, IdentificationIcon, UserIcon, DocumentTextIcon, ShieldExclamationIcon } from '@heroicons/react/24/outline';
import html2pdf from 'html2pdf.js';

const FormsWizardModal = ({ 
  selectedForm, 
  formStep, 
  isProcessing, 
  formSuccess, 
  currentUser,
  closeModal, 
  handleFormSubmit, 
  setFormStep 
}) => {
  if (!selectedForm) return null;

  const handleDownloadPDF = () => {
    const element = document.getElementById('voter-id-card');
    if (!element) return;
    const opt = {
      margin: 10,
      filename: 'Voter_ID_Card.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  const name = currentUser ? currentUser.name : 'Applicant';
  const epic = currentUser && currentUser.epic_number ? currentUser.epic_number : `EPIC${Math.floor(100000 + Math.random() * 900000)}`;
  const constituency = currentUser ? currentUser.constituency_id : 'Pending';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-fadeIn">
      <div className="bg-white dark:bg-darkCard w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-slideUp">
        
        {/* Modal Header */}
        <div className="bg-gray-50 dark:bg-gray-800 px-6 py-4 border-b dark:border-gray-700 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold font-sans text-gray-800 dark:text-white">{selectedForm.title} - {selectedForm.desc}</h2>
            {!formSuccess && !isProcessing && <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mt-1">Step {formStep} of 4</p>}
          </div>
          <button onClick={closeModal} className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 flex-1 overflow-y-auto">
          {isProcessing ? (
            <div className="flex flex-col items-center justify-center py-24 animate-fadeIn">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-6 shadow-lg"></div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white font-sans">Processing Request...</h3>
              <p className="text-gray-500 dark:text-gray-400 mt-2 font-medium text-center">Securely verifying details via ECI AI Engine</p>
            </div>
          ) : formSuccess ? (
            <div className="flex flex-col items-center py-10 animate-fadeIn">
              <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-100 dark:shadow-none dark:bg-green-900/30">
                <CheckCircleIcon className="w-14 h-14" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-2 font-sans">Application Approved!</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-10 text-center max-w-md font-medium">Your details have been successfully verified. Your Digital Voter ID has been generated instantly.</p>
              
              {/* Digital Voter ID UI Mock */}
              <div id="voter-id-card" className="w-full max-w-md bg-gradient-to-br from-gray-50 to-gray-200 dark:from-gray-800 dark:to-darkCard border border-gray-300 dark:border-gray-600 rounded-2xl p-6 shadow-2xl relative overflow-hidden transition-transform hover:scale-105">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 via-white to-green-500"></div>
                <div className="flex justify-between items-center mb-6 border-b pb-4 dark:border-gray-700">
                  <div>
                    <h4 className="font-bold text-lg text-primary tracking-wide">ELECTION COMMISSION</h4>
                    <p className="text-[10px] text-gray-500 tracking-widest font-bold">REPUBLIC OF INDIA</p>
                  </div>
                  <IdentificationIcon className="w-10 h-10 text-gray-400 drop-shadow-sm" />
                </div>
                <div className="flex gap-6">
                  <div className="w-24 h-28 bg-gray-300 dark:bg-gray-700 rounded-lg flex flex-col items-center justify-center text-gray-500 border border-gray-400 dark:border-gray-600 shadow-inner">
                    <UserIcon className="w-12 h-12 mb-1" />
                    <span className="text-[8px] font-bold">PHOTO</span>
                  </div>
                  <div className="space-y-3 flex-1">
                    <div>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-bold tracking-wider">Name</p>
                      <p className="font-bold text-lg text-gray-800 dark:text-white leading-tight">{name}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-bold tracking-wider">EPIC NO</p>
                      <p className="font-mono font-bold text-primary text-base bg-green-50 dark:bg-green-900/20 px-2 py-1 inline-block rounded border border-green-200 dark:border-green-800">{epic}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-bold tracking-wider">Constituency</p>
                      <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">{constituency}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit}>
              {/* Progress Bar */}
              <div className="mb-8 flex gap-2">
                {[1,2,3,4].map(step => (
                  <div key={step} className={`h-2 flex-1 rounded-full transition-colors duration-500 ${formStep >= step ? 'bg-primary shadow-sm' : 'bg-gray-200 dark:bg-gray-700'}`}></div>
                ))}
              </div>

              {/* Form Steps */}
              {formStep === 1 && (
                <div className="space-y-5 animate-fadeIn">
                  <h3 className="font-bold text-xl mb-6 text-gray-800 dark:text-white font-sans">Personal Details</h3>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
                    <input type="text" className="input-field shadow-sm bg-gray-50 focus:bg-white transition-colors" defaultValue="Dhiyaashri" required />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Date of Birth</label>
                      <input type="date" className="input-field shadow-sm bg-gray-50 focus:bg-white transition-colors" required />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Gender</label>
                      <select className="input-field shadow-sm bg-gray-50 focus:bg-white transition-colors" required>
                        <option>Female</option>
                        <option>Male</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {formStep === 2 && (
                <div className="space-y-5 animate-fadeIn">
                  <h3 className="font-bold text-xl mb-6 text-gray-800 dark:text-white font-sans">Address Details</h3>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Permanent Address</label>
                    <textarea className="input-field h-28 resize-none shadow-sm bg-gray-50 focus:bg-white transition-colors" required placeholder="Enter full permanent address..."></textarea>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">State</label>
                      <select className="input-field shadow-sm bg-gray-50 focus:bg-white transition-colors" required>
                        <option>Tamil Nadu</option>
                        <option>Kerala</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Pincode</label>
                      <input type="text" className="input-field shadow-sm bg-gray-50 focus:bg-white transition-colors" required pattern="[0-9]{6}" placeholder="e.g. 600001" />
                    </div>
                  </div>
                </div>
              )}

              {formStep === 3 && (
                <div className="space-y-6 animate-fadeIn">
                  <h3 className="font-bold text-xl mb-6 text-gray-800 dark:text-white font-sans">Document Upload</h3>
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800/30 rounded-xl p-8 text-center hover:bg-gray-100 dark:hover:bg-gray-800/80 hover:border-primary transition-all cursor-pointer group shadow-sm">
                    <DocumentTextIcon className="w-14 h-14 text-gray-400 mx-auto mb-4 group-hover:text-primary transition-colors drop-shadow-sm" />
                    <p className="font-bold text-gray-700 dark:text-gray-200 mb-1">Click to upload Age Proof</p>
                    <p className="text-sm text-gray-500 font-medium">Aadhaar, PAN, or Birth Certificate (Max 2MB)</p>
                  </div>
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800/30 rounded-xl p-8 text-center hover:bg-gray-100 dark:hover:bg-gray-800/80 hover:border-primary transition-all cursor-pointer group shadow-sm">
                    <UserIcon className="w-14 h-14 text-gray-400 mx-auto mb-4 group-hover:text-primary transition-colors drop-shadow-sm" />
                    <p className="font-bold text-gray-700 dark:text-gray-200 mb-1">Click to upload Passport Photo</p>
                    <p className="text-sm text-gray-500 font-medium">Recent color photo with white background</p>
                  </div>
                </div>
              )}

              {formStep === 4 && (
                <div className="space-y-6 animate-fadeIn">
                  <h3 className="font-bold text-xl mb-6 text-gray-800 dark:text-white font-sans">Review & Submit</h3>
                  <div className="bg-orange-50 dark:bg-orange-900/10 border border-orange-200 dark:border-orange-800 rounded-xl p-6 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-2 h-full bg-accent"></div>
                    <h4 className="font-bold text-lg text-orange-800 dark:text-orange-400 mb-3 flex items-center gap-2">
                      <ShieldExclamationIcon className="w-6 h-6" /> Aadhaar e-Sign Verification
                    </h4>
                    <p className="text-sm text-gray-700 dark:text-gray-300 mb-5 font-medium leading-relaxed">
                      By clicking submit, you authorize Jan-Mat Nexus to securely verify your details via Aadhaar API. 
                      This action acts as your legally binding digital signature.
                    </p>
                    <div className="bg-white dark:bg-darkCard p-5 rounded-lg text-sm border dark:border-gray-700 shadow-sm">
                      <div className="flex justify-between mb-3 pb-3 border-b dark:border-gray-700">
                        <span className="text-gray-500 font-medium">Applicant Name</span>
                        <span className="font-bold text-gray-800 dark:text-gray-200 text-base">{name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500 font-medium">Application Type</span>
                        <span className="font-bold text-primary bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded">{selectedForm.title}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Form Action Buttons */}
              <div className="flex justify-between mt-10 pt-6 border-t dark:border-gray-700">
                {formStep > 1 ? (
                  <button type="button" onClick={() => setFormStep(formStep - 1)} className="btn-secondary px-6 font-bold shadow-sm">
                    Back
                  </button>
                ) : <div />}
                <button type="submit" className="btn-primary shadow-md hover:shadow-lg px-8 py-3 text-lg transition-transform hover:-translate-y-0.5">
                  {formStep === 4 ? 'E-Sign & Submit' : 'Continue to Next Step'}
                </button>
              </div>
            </form>
          )}
        </div>
        
        {/* Success Footer Buttons */}
        {formSuccess && (
          <div className="bg-gray-50 dark:bg-gray-800 px-6 py-5 border-t dark:border-gray-700 flex justify-end gap-4">
            <button onClick={closeModal} className="btn-secondary font-bold px-6">Close Panel</button>
            <button onClick={handleDownloadPDF} className="btn-primary flex items-center gap-2 font-bold px-6 shadow-md">
              Download PDF
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FormsWizardModal;
