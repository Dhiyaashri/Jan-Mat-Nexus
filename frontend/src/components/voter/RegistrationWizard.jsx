import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { DocumentCheckIcon } from '@heroicons/react/24/outline';

const RegistrationWizard = ({ setVoterStatus, setActiveView }) => {
  const { t } = useLanguage();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    dob: '',
    address: '',
    pincode: '',
    idProof: null,
  });

  const handleNext = (e) => {
    e.preventDefault();
    if (step < 4) setStep(step + 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call and success
    setTimeout(() => {
      setVoterStatus('registered');
      setActiveView('overview');
    }, 1500);
  };

  return (
    <div className="card max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">{t('form6')}</h2>
      
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          <span className={`text-xs font-semibold ${step >= 1 ? 'text-primary' : 'text-gray-400'}`}>{t('personal_info')}</span>
          <span className={`text-xs font-semibold ${step >= 2 ? 'text-primary' : 'text-gray-400'}`}>{t('address')}</span>
          <span className={`text-xs font-semibold ${step >= 3 ? 'text-primary' : 'text-gray-400'}`}>{t('document_upload')}</span>
          <span className={`text-xs font-semibold ${step >= 4 ? 'text-primary' : 'text-gray-400'}`}>{t('aadhaar_esign')}</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full">
          <div 
            className="h-2 bg-primary rounded-full transition-all duration-300" 
            style={{ width: `${((step - 1) / 3) * 100}%` }}
          ></div>
        </div>
      </div>

      <form onSubmit={step === 4 ? handleSubmit : handleNext}>
        {step === 1 && (
          <div className="space-y-4 animate-fadeIn">
            <div>
              <label className="block text-sm font-medium mb-1">{t('full_name')}</label>
              <input 
                type="text" 
                className="input-field" 
                required 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">{t('dob')}</label>
              <input 
                type="date" 
                className="input-field" 
                required 
                value={formData.dob}
                onChange={e => setFormData({...formData, dob: e.target.value})}
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate-fadeIn">
            <div>
              <label className="block text-sm font-medium mb-1">{t('address')}</label>
              <textarea 
                className="input-field h-24 resize-none" 
                required
                value={formData.address}
                onChange={e => setFormData({...formData, address: e.target.value})}
              ></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">{t('pincode')}</label>
              <input 
                type="text" 
                className="input-field" 
                required 
                pattern="[0-9]{6}" 
                title="6 digit pincode"
                value={formData.pincode}
                onChange={e => setFormData({...formData, pincode: e.target.value})}
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 animate-fadeIn text-center py-8">
            <DocumentCheckIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <label className="block text-sm font-medium mb-2">{t('upload_id')}</label>
            <input 
              type="file" 
              className="block w-full text-sm text-gray-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-full file:border-0
                file:text-sm file:font-semibold
                file:bg-primary file:text-white
                hover:file:bg-green-700
                cursor-pointer"
              required
              onChange={e => setFormData({...formData, idProof: e.target.files[0]})}
            />
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4 animate-fadeIn text-center py-8">
            <div className="bg-orange-50 dark:bg-orange-900/20 p-6 rounded-lg border border-orange-200 dark:border-orange-800">
              <h3 className="text-xl font-bold mb-2">Aadhaar e-Sign Validation</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                Please verify your details and click below to simulate Aadhaar based OTP signature.
              </p>
              <div className="text-left bg-white dark:bg-dark p-4 rounded mb-6 text-sm">
                <p><strong>Name:</strong> {formData.name}</p>
                <p><strong>DOB:</strong> {formData.dob}</p>
                <p><strong>Address:</strong> {formData.address}, {formData.pincode}</p>
              </div>
              <p className="text-xs text-gray-500 mb-2">Simulated OTP verification will occur on submit.</p>
            </div>
          </div>
        )}

        <div className="flex justify-between mt-8 pt-4 border-t dark:border-gray-700">
          {step > 1 ? (
            <button type="button" onClick={() => setStep(step - 1)} className="btn-secondary">
              {t('back')}
            </button>
          ) : <div></div>}
          
          <button type="submit" className="btn-primary">
            {step === 4 ? t('submit_application') : t('next')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default RegistrationWizard;
