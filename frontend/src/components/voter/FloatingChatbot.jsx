import React, { useState } from 'react';
import { ChatBubbleLeftEllipsisIcon, XMarkIcon, IdentificationIcon, ArrowRightIcon } from '@heroicons/react/24/outline';

const FloatingChatbot = ({ isChatOpen, setIsChatOpen, currentUser }) => {
  const name = currentUser ? currentUser.name : 'Voter';
  const initialMessage = { sender: 'bot', text: `Hi ${name}! I'm your digital Election Assistant. How can I guide you today?` };
  
  const [messages, setMessages] = useState([initialMessage]);
  const [inputValue, setInputValue] = useState('');

  const handleSend = (text) => {
    if (!text.trim()) return;
    
    // Add user message
    const newMessages = [...messages, { sender: 'user', text }];
    setMessages(newMessages);
    setInputValue('');

    // Simulate bot response
    setTimeout(() => {
      let botReply = '';
      const lowerText = text.toLowerCase();
      
      if (lowerText.includes('register') || lowerText.includes('form 6')) {
        botReply = "To register as a new voter, you need to fill out Form 6. You'll need an age proof, address proof, and a photo. You can apply directly from the Forms Center!";
      } else if (lowerText.includes('booth') || lowerText.includes('where to vote')) {
        botReply = "You can find your polling booth location in the 'Election Day Assistant' section below. It includes live queue times and directions!";
      } else if (lowerText.includes('correction') || lowerText.includes('form 8')) {
        botReply = "Need to correct your details? Please submit Form 8 from the Forms Center. It allows corrections to name, address, and more.";
      } else {
        botReply = "I can help with voter registration, finding your booth, or correcting details. For further assistance, please contact Helpline: 1950 or email support@janmatnexus.in";
      }

      setMessages([...newMessages, { sender: 'bot', text: botReply }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {isChatOpen && (
        <div className="bg-white dark:bg-darkCard w-80 h-[450px] rounded-2xl shadow-2xl mb-4 border border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden animate-slideUp">
          <div className="bg-primary text-white p-4 flex justify-between items-center shadow-md z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center border border-white/30 backdrop-blur-sm">
                <IdentificationIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold leading-tight font-sans text-lg">E-Assistant</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse shadow-[0_0_8px_#86efac]"></span>
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">Online</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsChatOpen(false)} className="hover:bg-green-700 p-1.5 rounded-full transition-colors">
              <XMarkIcon className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto bg-gray-50 dark:bg-dark flex flex-col gap-3 text-sm scroll-smooth">
            {messages.map((msg, idx) => (
              <div key={idx} className={`p-3.5 rounded-xl text-gray-800 dark:text-gray-200 leading-relaxed font-medium shadow-sm max-w-[85%] ${msg.sender === 'user' ? 'bg-orange-100 dark:bg-orange-900/30 self-end border border-orange-200 dark:border-orange-800/50 rounded-tr-sm' : 'bg-white dark:bg-gray-800 self-start border border-gray-100 dark:border-gray-700 rounded-tl-sm'}`}>
                {msg.text}
              </div>
            ))}
            
            {messages.length === 1 && (
              <div className="flex flex-col gap-2 mt-2 self-start w-full pr-8">
                <button onClick={() => handleSend('register')} className="bg-orange-50 text-orange-700 border border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800/50 p-2.5 rounded-xl text-left hover:bg-orange-100 hover:-translate-y-0.5 transition-all text-xs font-bold shadow-sm">
                  👉 Register voter ID (Form 6)
                </button>
                <button onClick={() => handleSend('booth')} className="bg-orange-50 text-orange-700 border border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800/50 p-2.5 rounded-xl text-left hover:bg-orange-100 hover:-translate-y-0.5 transition-all text-xs font-bold shadow-sm">
                  👉 Find polling booth
                </button>
                <button onClick={() => handleSend('correction')} className="bg-orange-50 text-orange-700 border border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800/50 p-2.5 rounded-xl text-left hover:bg-orange-100 hover:-translate-y-0.5 transition-all text-xs font-bold shadow-sm">
                  👉 Correct details (Form 8)
                </button>
              </div>
            )}
            
            <div className="mt-4 p-3 bg-gray-100 dark:bg-gray-800/50 rounded-lg text-xs text-center border border-gray-200 dark:border-gray-700 shadow-sm text-gray-500 dark:text-gray-400">
              <span className="font-bold block text-gray-700 dark:text-gray-300">Contact Support:</span>
              📞 Helpline: 1950<br/>
              📧 support@janmatnexus.in
            </div>
          </div>
          
          <div className="p-4 border-t dark:border-gray-700 bg-white dark:bg-darkCard shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
            <form onSubmit={(e) => { e.preventDefault(); handleSend(inputValue); }} className="relative">
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your query..." 
                className="w-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full pl-4 pr-10 py-2.5 outline-none text-sm focus:ring-2 focus:ring-primary/50 transition-shadow font-medium" 
              />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-primary text-white rounded-full hover:bg-green-700 transition-colors">
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
      <button 
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="w-16 h-16 bg-gradient-to-tr from-accent to-orange-400 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all focus:outline-none focus:ring-4 focus:ring-orange-500/30 group"
      >
        {isChatOpen ? <XMarkIcon className="w-8 h-8 group-hover:rotate-90 transition-transform duration-300" /> : <ChatBubbleLeftEllipsisIcon className="w-8 h-8 group-hover:-rotate-12 transition-transform duration-300" />}
      </button>
    </div>
  );
};

export default FloatingChatbot;
