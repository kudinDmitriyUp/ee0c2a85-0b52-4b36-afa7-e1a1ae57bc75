import React, { useState } from 'react';
import { X } from 'lucide-react';

const PrivacyNotice = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-sm z-50">
      <div className="bg-brand-gray border border-brand-light-gray rounded-2xl p-6 shadow-2xl">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-semibold text-brand-white">We Value Your Privacy</h3>
          <button 
            onClick={() => setIsVisible(false)}
            className="text-brand-text-gray hover:text-brand-white transition-colors duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-brand-text-gray text-sm mb-4">
          This website uses cookies to enhance your browsing experience. Read more about our privacy policy.
        </p>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsVisible(false)}
            className="flex-1 bg-brand-white text-brand-dark py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-300"
          >
            Accept
          </button>
          <button 
            onClick={() => setIsVisible(false)}
            className="flex-1 border border-brand-light-gray text-brand-white py-2 px-4 rounded-lg font-medium hover:bg-brand-light-gray transition-colors duration-300"
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrivacyNotice;