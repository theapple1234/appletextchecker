import React, { useState } from 'react';
import { Sparkles, X } from 'lucide-react';

interface AiModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (instruction: string) => void;
}

const AiModal: React.FC<AiModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [instruction, setInstruction] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (instruction.trim()) {
      onSubmit(instruction);
      setInstruction('');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all scale-100">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2 text-purple-600">
              <Sparkles size={24} />
              <h3 className="text-xl font-bold font-sans">AI Assistant</h3>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <X size={20} />
            </button>
          </div>
          
          <p className="text-gray-600 mb-4 text-sm">
            What would you like me to write, rewrite, or fix?
          </p>

          <form onSubmit={handleSubmit}>
            <textarea
              autoFocus
              className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none bg-gray-50 text-gray-800 text-sm"
              rows={4}
              placeholder="e.g., 'Write a poem about coffee', 'Fix the grammar in the second paragraph', 'Continue this story'..."
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
            />
            
            <div className="flex justify-end gap-3 mt-4">
              <button 
                type="button" 
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit"
                disabled={!instruction.trim()}
                className="px-4 py-2 text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 rounded-lg shadow-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Generate
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AiModal;