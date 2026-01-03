import React from 'react';
import { 
  Bold, 
  Italic, 
  Underline, 
  AlignLeft, 
  AlignCenter, 
  AlignRight, 
  Camera, 
  Eraser
} from 'lucide-react';
import { EditorCommand } from '../types';

interface ToolbarProps {
  onCommand: (command: EditorCommand) => void;
  onCapture: () => void;
  onClear: () => void;
}

const Toolbar: React.FC<ToolbarProps> = ({ 
  onCommand, 
  onCapture, 
  onClear,
}) => {
  
  const ButtonClass = "p-2 rounded-lg hover:bg-gray-100 text-gray-600 hover:text-gray-900 transition-colors duration-200 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-accent/20";
  const Divider = () => <div className="w-px h-5 bg-gray-200 mx-1" />;

  return (
    <div className="sticky top-4 z-50 mx-auto w-full max-w-2xl bg-white/95 backdrop-blur-sm shadow-lg shadow-gray-200/50 rounded-xl border border-white/50 ring-1 ring-gray-100 p-1.5 flex flex-wrap items-center gap-1 justify-between mb-8 no-print transition-all hover:shadow-xl">
      
      <div className="flex items-center gap-0.5">
        <button onClick={() => onCommand(EditorCommand.BOLD)} className={ButtonClass} title="Bold (Ctrl+B)">
          <Bold size={18} strokeWidth={2.5} />
        </button>
        <button onClick={() => onCommand(EditorCommand.ITALIC)} className={ButtonClass} title="Italic (Ctrl+I)">
          <Italic size={18} strokeWidth={2.5} />
        </button>
        <button onClick={() => onCommand(EditorCommand.UNDERLINE)} className={ButtonClass} title="Underline (Ctrl+U)">
          <Underline size={18} strokeWidth={2.5} />
        </button>
        
        <Divider />
        
        <button onClick={() => onCommand(EditorCommand.JUSTIFY_LEFT)} className={ButtonClass} title="Align Left">
          <AlignLeft size={18} />
        </button>
        <button onClick={() => onCommand(EditorCommand.JUSTIFY_CENTER)} className={ButtonClass} title="Align Center">
          <AlignCenter size={18} />
        </button>
        <button onClick={() => onCommand(EditorCommand.JUSTIFY_RIGHT)} className={ButtonClass} title="Align Right">
          <AlignRight size={18} />
        </button>
      </div>

      <div className="flex items-center gap-1">
        <Divider />
        
        <button 
          onClick={onClear} 
          className={`${ButtonClass} text-red-400 hover:text-red-600 hover:bg-red-50`} 
          title="Clear Page"
        >
          <Eraser size={18} />
        </button>

        <Divider />

        <button 
          onClick={onCapture} 
          className="ml-1 p-2 rounded-lg bg-gray-800 text-white hover:bg-gray-700 transition-all shadow-sm flex items-center justify-center"
          title="Capture Screenshot"
        >
          <Camera size={18} />
        </button>
      </div>
    </div>
  );
};

export default Toolbar;